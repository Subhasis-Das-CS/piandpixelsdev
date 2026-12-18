import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const SITE_URL = 'https://piandpixels.in';
const FIREBASE_PROJECT_ID = 'piandpixels-369a5';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const TODAY = new Date().toISOString().slice(0, 10);

const SAMPLE_CLASS_META = [
  { id: 'class-10', label: 'Class 10', board: 'ICSE', subject: 'Computer Applications', maxMarks: 100, timeAllowed: 'Two hours' },
  { id: 'class-12', label: 'Class 12', board: 'ISC', subject: 'Computer Science (Paper 1 Theory)', maxMarks: 70, timeAllowed: 'Three hours' },
  { id: 'class-9', label: 'Class 9', board: 'ICSE', subject: 'Computer Applications', maxMarks: 100, timeAllowed: 'Two hours' },
  { id: 'class-11', label: 'Class 11', board: 'ISC', subject: 'Computer Science (Paper 1 Theory)', maxMarks: 70, timeAllowed: 'Three hours' },
  { id: 'class-8', label: 'Class 8', board: 'ICSE', subject: 'Computer Studies', maxMarks: 80, timeAllowed: 'Two hours' },
];

const escapeHtml = (str = '') =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const safeJsonLd = (obj) => JSON.stringify(obj).replace(/<\//g, '<\\/');

const slugify = (text = '') =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getSubtopicSlug = (sub) => sub?.seo?.slug || slugify(sub?.id || sub?.title || 'lesson');

const getCodeText = (code) => {
  if (!code) return '';
  return typeof code === 'string' ? code : code.content || '';
};

const getCodeTitle = (block) => {
  if (typeof block.code === 'object' && block.code?.title) return block.code.title;
  return block.codeTitle || 'Code Example';
};

// Decodes Firestore REST API field values into plain JS values
const decodeFirestoreValue = (val) => {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('nullValue' in val) return null;
  if ('timestampValue' in val) return val.timestampValue;
  if ('arrayValue' in val) {
    return (val.arrayValue.values || []).map(decodeFirestoreValue);
  }
  if ('mapValue' in val) {
    const out = {};
    const fields = val.mapValue.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return null;
};

// Fetches all publicly readable published Sample Papers from Firestore REST API
const fetchPublicSamplePapersFromFirestore = async () => {
  const endpoint = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:runQuery`;
  const payload = {
    structuredQuery: {
      from: [{ collectionId: 'pyq_papers' }],
      where: {
        compositeFilter: {
          op: 'AND',
          filters: [
            {
              fieldFilter: {
                field: { fieldPath: 'paperKind' },
                op: 'EQUAL',
                value: { stringValue: 'sample' },
              },
            },
            {
              fieldFilter: {
                field: { fieldPath: 'published' },
                op: 'EQUAL',
                value: { booleanValue: true },
              },
            },
          ],
        },
      },
    },
  };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      console.warn(
        `⚠️ Could not fetch cloud sample papers (HTTP ${res.status}). Make sure Firestore rules allow public read for published sample papers.`
      );
      return [];
    }

    const rows = await res.json();
    const docs = [];
    for (const row of Array.isArray(rows) ? rows : []) {
      if (!row?.document?.fields) continue;
      const docName = row.document.name || '';
      const docId = docName.split('/').pop() || '';
      const decoded = {};
      for (const [k, v] of Object.entries(row.document.fields)) {
        decoded[k] = decodeFirestoreValue(v);
      }
      docs.push({ _docId: docId, ...decoded });
    }
    return docs;
  } catch (err) {
    console.warn(`⚠️ Skipped cloud sample paper fetch during SEO build: ${err.message}`);
    return [];
  }
};

// Injects crawlable SEO HTML into <noscript id="seo-fallback"> (never inside #root,
// so visitors always see the branded Pi Boot Loader instead of unstyled fallback text).
const injectSeoNoscript = (html, seoBodyHtml) => {
  const noscriptTag = `<noscript id="seo-fallback">${seoBodyHtml}</noscript>`;
  if (/<noscript\s+id=["']seo-fallback["'][^>]*>[\s\S]*?<\/noscript>/i.test(html)) {
    return html.replace(
      /<noscript\s+id=["']seo-fallback["'][^>]*>[\s\S]*?<\/noscript>/i,
      () => noscriptTag
    );
  }
  return html.replace(/<\/body>/i, () => `    ${noscriptTag}\n  </body>`);
};

// Render semantic, crawlable HTML for Study Hub subtopics
const renderSubtopicHtml = (cls, topic, subtopic, canonicalUrl) => {
  const h1 = subtopic.seo?.h1 || `${subtopic.title} — ${cls.board} ${cls.label} Computer Science`;
  const introDesc =
    subtopic.seo?.description ||
    `Complete ${cls.board} ${cls.label} Computer Science notes on ${topic.title}: ${subtopic.title} by Subhasis Sir (Subhasis Das) at Pi & Pixels.`;

  const blocksHtml = (subtopic.blocks || [])
    .map((block) => {
      const parts = [];
      if (block.heading) parts.push(`<h2>${escapeHtml(block.heading)}</h2>`);
      if (block.paragraphs?.length) {
        parts.push(block.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n'));
      }
      if (block.bullets?.length) {
        parts.push(`<ul>${block.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`);
      }
      if (block.steps?.length) {
        parts.push(`<ol>${block.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>`);
      }
      if (block.table?.headers && block.table?.rows) {
        const thead = `<thead><tr>${block.table.headers
          .map((h) => `<th>${escapeHtml(h)}</th>`)
          .join('')}</tr></thead>`;
        const tbody = `<tbody>${block.table.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
          .join('')}</tbody>`;
        parts.push(`<table>${thead}${tbody}</table>`);
      }
      if (block.code) {
        parts.push(
          `<figure><figcaption>${escapeHtml(getCodeTitle(block))}</figcaption><pre><code>${escapeHtml(
            getCodeText(block.code)
          )}</code></pre></figure>`
        );
      }
      if (block.callout) {
        parts.push(
          `<aside><strong>${escapeHtml(block.callout.title || 'Note')}:</strong> <p>${escapeHtml(
            block.callout.text || ''
          )}</p></aside>`
        );
      }
      if (block.qa?.length) {
        const qaItems = block.qa
          .map(
            (item) =>
              `<article><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></article>`
          )
          .join('\n');
        parts.push(`<section>${qaItems}</section>`);
      }
      return `<section>${parts.join('\n')}</section>`;
    })
    .join('\n');

  const siblingLinks = (topic.subtopics || [])
    .map((s) => {
      const href = `/notes/${cls.id}/${getSubtopicSlug(s)}/`;
      return `<li><a href="${href}">${escapeHtml(s.title)}</a></li>`;
    })
    .join('');

  return `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <nav aria-label="Breadcrumb">
        <a href="/">Home</a> &rsaquo;
        <a href="/notes/">Study Hub</a> &rsaquo;
        <a href="/notes/${cls.id}/">${escapeHtml(cls.label)} (${escapeHtml(cls.board)})</a> &rsaquo;
        <span>${escapeHtml(topic.title)}</span>
      </nav>
      <article>
        <h1>${escapeHtml(h1)}</h1>
        <p>${escapeHtml(introDesc)}</p>
        ${blocksHtml}
      </article>
      <aside>
        <h2>More in ${escapeHtml(topic.title)}</h2>
        <ul>${siblingLinks}</ul>
      </aside>
      <p><a href="${canonicalUrl}">Canonical link</a></p>
    </main>
  `.trim();
};

const renderClassIndexHtml = (cls) => {
  const topicsHtml = (cls.topics || [])
    .map((topic) => {
      const links = (topic.subtopics || [])
        .map(
          (sub) =>
            `<li><a href="/notes/${cls.id}/${getSubtopicSlug(sub)}/">${escapeHtml(sub.title)}</a></li>`
        )
        .join('');
      return `<section><h2>${escapeHtml(topic.title)}</h2><ul>${links}</ul></section>`;
    })
    .join('\n');

  return `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <nav><a href="/">Home</a> &rsaquo; <a href="/notes/">Study Hub</a> &rsaquo; <span>${escapeHtml(cls.label)}</span></nav>
      <h1>${escapeHtml(cls.board)} ${escapeHtml(cls.label)} Computer Science Notes — Subhasis Sir (Pi &amp; Pixels)</h1>
      <p>Complete chapter-wise ${escapeHtml(cls.board)} ${escapeHtml(cls.label)} Computer Science notes, diagrams, Java &amp; Python programs, and solved board questions by Subhasis Sir (Subhasis Das).</p>
      ${topicsHtml}
    </main>
  `.trim();
};

const renderNotesHubHtml = (syllabus) => {
  const classBlocks = syllabus
    .filter((c) => c.topics?.length > 0)
    .map((cls) => {
      const topicList = cls.topics
        .map((t) => {
          const firstSub = t.subtopics?.[0];
          const href = firstSub ? `/notes/${cls.id}/${getSubtopicSlug(firstSub)}/` : `/notes/${cls.id}/`;
          return `<li><a href="${href}">${escapeHtml(t.title)}</a></li>`;
        })
        .join('');
      return `<section><h2><a href="/notes/${cls.id}/">${escapeHtml(cls.label)} (${escapeHtml(cls.board)})</a></h2><ul>${topicList}</ul></section>`;
    })
    .join('\n');

  return `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <nav><a href="/">Home</a> &rsaquo; <span>Study Hub</span></nav>
      <h1>Pi &amp; Pixels Study Hub — ICSE &amp; ISC Computer Science Notes by Subhasis Sir</h1>
      <p>Free structured ICSE &amp; ISC Computer Science notes (Classes 8–12), SVG logic diagrams, solved Java &amp; Python programs, and exam practice curated by Subhasis Das (Subhasis Sir).</p>
      ${classBlocks}
    </main>
  `.trim();
};

// Render semantic, crawlable HTML for Sample Papers Hub, Class Hubs, and Individual Papers (NO SOLUTIONS)
const renderTableFallbackHtml = (table) => {
  if (!table?.headers?.length && !table?.rows?.length) return '';
  const thead = table.headers?.length
    ? `<thead><tr>${table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`
    : '';
  const tbody = table.rows?.length
    ? `<tbody>${table.rows
        .map(
          (r) =>
            `<tr>${(Array.isArray(r) ? r : [r]).map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`
        )
        .join('')}</tbody>`
    : '';
  return `<table>${thead}${tbody}</table>`;
};

const renderSamplePapersHubHtml = (papersByClass) => {
  const classSections = SAMPLE_CLASS_META.map((cls) => {
    const list = papersByClass[cls.id] || [];
    const items = list.length
      ? `<ul>${list
          .map(
            (p) =>
              `<li><a href="/sample-papers/${cls.id}/${p.id}/">${escapeHtml(
                p.examTitle || p.shortLabel
              )} — ${escapeHtml(p.subject)} (${escapeHtml(p.maxMarks)} Marks)</a></li>`
          )
          .join('')}</ul>`
      : `<p>Sample question papers for ${escapeHtml(cls.board)} ${escapeHtml(cls.label)} are being added soon.</p>`;

    return `<section><h2><a href="/sample-papers/${cls.id}/">${escapeHtml(cls.board)} ${escapeHtml(cls.label)} ${escapeHtml(cls.subject)} Sample Papers</a></h2>${items}</section>`;
  }).join('\n');

  return `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>Sample Papers</span></nav>
      <h1>Free ICSE &amp; ISC Computer Science Sample Question Papers (Classes 8–12) — Pi &amp; Pixels</h1>
      <p>Download free print-friendly CISCE pattern Computer Applications and Computer Science Sample Question Papers curated by Subhasis Sir (Subhasis Das). Sign in free on the Pi &amp; Pixels Student Portal to unlock complete step-by-step model solutions, Java programs, and Variable Description Tables (VDT).</p>
      ${classSections}
      <p><a href="/#/portal/sample-papers">Sign in free on Pi &amp; Pixels Student Portal for complete solutions</a></p>
    </main>
  `.trim();
};

const renderSampleClassIndexHtml = (clsMeta, papers) => {
  const listHtml = papers.length
    ? `<ul>${papers
        .map(
          (p) =>
            `<li><a href="/sample-papers/${clsMeta.id}/${p.id}/">${escapeHtml(
              p.examTitle || p.shortLabel
            )} (${escapeHtml(p.paperCode || '')} • ${escapeHtml(p.maxMarks)} Marks, ${escapeHtml(
              p.timeAllowed
            )})</a></li>`
        )
        .join('')}</ul>`
    : `<p>New ${escapeHtml(clsMeta.board)} ${escapeHtml(clsMeta.label)} sample question papers will be published here shortly.</p>`;

  return `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <nav aria-label="Breadcrumb">
        <a href="/">Home</a> &rsaquo;
        <a href="/sample-papers/">Sample Papers</a> &rsaquo;
        <span>${escapeHtml(clsMeta.label)} (${escapeHtml(clsMeta.board)})</span>
      </nav>
      <h1>${escapeHtml(clsMeta.board)} ${escapeHtml(clsMeta.label)} ${escapeHtml(clsMeta.subject)} Sample Question Papers (Free PDF)</h1>
      <p>Practice authentic ${escapeHtml(clsMeta.maxMarks)}-mark, ${escapeHtml(clsMeta.timeAllowed)} ${escapeHtml(clsMeta.board)} ${escapeHtml(clsMeta.label)} Computer Sample Question Papers by Subhasis Sir at Pi &amp; Pixels. Export ink-friendly Question Paper PDFs free and sign in to view step-by-step solutions.</p>
      ${listHtml}
      <p><a href="/notes/${clsMeta.id}/">Browse ${escapeHtml(clsMeta.board)} ${escapeHtml(clsMeta.label)} Study Notes</a></p>
    </main>
  `.trim();
};

const renderSamplePaperHtml = (paper, clsMeta, siblingPapers, canonicalUrl) => {
  const sectionsHtml = (paper.sections || [])
    .map((sec) => {
      const questionsHtml = (sec.questions || [])
        .map((q) => {
          const subHtml = (q.subQuestions || [])
            .map((sq) => {
              const opts = sq.options?.length
                ? `<ol type="a">${sq.options.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ol>`
                : '';
              return `
                <li>
                  <p><strong>${escapeHtml(sq.label)}</strong> ${escapeHtml(sq.prompt)}${
                    sq.marks !== null && sq.marks !== undefined ? ` [${escapeHtml(sq.marks)}]` : ''
                  }</p>
                  ${sq.code ? `<pre><code>${escapeHtml(sq.code)}</code></pre>` : ''}
                  ${renderTableFallbackHtml(sq.table)}
                  ${opts}
                </li>
              `.trim();
            })
            .join('\n');

          // Solutions and correctOptionIndex are intentionally omitted so answers remain login-gated
          return `
            <article>
              <h3>${escapeHtml(q.heading)}${
                q.marks !== null && q.marks !== undefined ? ` [${escapeHtml(q.marks)} Marks]` : ''
              }</h3>
              ${q.instruction ? `<p><em>${escapeHtml(q.instruction)}</em></p>` : ''}
              ${q.prompt ? `<p>${escapeHtml(q.prompt)}</p>` : ''}
              ${q.code ? `<pre><code>${escapeHtml(q.code)}</code></pre>` : ''}
              ${renderTableFallbackHtml(q.table)}
              ${subHtml ? `<ul style="list-style:none;padding-left:0;">${subHtml}</ul>` : ''}
            </article>
          `.trim();
        })
        .join('\n');

      return `
        <section>
          <h2>${escapeHtml(sec.title)} ${escapeHtml(sec.marksLabel || '')}</h2>
          ${sec.subtitle ? `<p><em>${escapeHtml(sec.subtitle)}</em></p>` : ''}
          ${sec.note ? `<p>${escapeHtml(sec.note)}</p>` : ''}
          ${questionsHtml}
        </section>
      `.trim();
    })
    .join('\n');

  const moreLinks = (siblingPapers || [])
    .filter((p) => p.id !== paper.id)
    .map(
      (p) =>
        `<li><a href="/sample-papers/${clsMeta.id}/${p.id}/">${escapeHtml(
          p.examTitle || p.shortLabel
        )}</a></li>`
    )
    .join('');

  return `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <nav aria-label="Breadcrumb">
        <a href="/">Home</a> &rsaquo;
        <a href="/sample-papers/">Sample Papers</a> &rsaquo;
        <a href="/sample-papers/${clsMeta.id}/">${escapeHtml(clsMeta.label)} (${escapeHtml(clsMeta.board)})</a> &rsaquo;
        <span>${escapeHtml(paper.shortLabel || paper.examTitle)}</span>
      </nav>
      <article>
        <h1>${escapeHtml(paper.examTitle)} — ${escapeHtml(paper.subject)} (${escapeHtml(clsMeta.board)} ${escapeHtml(clsMeta.label)})</h1>
        <p><strong>Paper Code:</strong> ${escapeHtml(paper.paperCode || '')} | <strong>Maximum Marks:</strong> ${escapeHtml(paper.maxMarks)} | <strong>Time Allowed:</strong> ${escapeHtml(paper.timeAllowed)}</p>
        ${sectionsHtml}
      </article>
      <aside>
        <h2>Free Step-by-Step Model Solutions &amp; Java Programs</h2>
        <p>All sample papers and solutions are 100% free of cost. Sign in free on the <a href="/#/portal/sample-papers">Pi &amp; Pixels Student Portal</a> to reveal complete answers, Java programs, and Variable Description Tables (VDT).</p>
      </aside>
      ${moreLinks ? `<aside><h2>More ${escapeHtml(clsMeta.board)} ${escapeHtml(clsMeta.label)} Sample Papers</h2><ul>${moreLinks}</ul></aside>` : ''}
      <p><a href="${canonicalUrl}">Canonical link</a></p>
    </main>
  `.trim();
};

const renderPyqsShowcaseFallbackHtml = () =>
  `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <nav><a href="/">Home</a> &rsaquo; <span>Board PYQ Papers</span></nav>
      <h1>ICSE Class 10 &amp; ISC Class 12 Computer Board PYQ Papers (2023–2026) — Pi &amp; Pixels</h1>
      <p>Verified CISCE ICSE Class 10 Computer Applications (100 Marks) and ISC Class 12 Computer Science (70 Marks) Board Question Papers with step-by-step hidden solutions, Java programs, K-Maps, and Variable Description Tables curated by Subhasis Sir (Subhasis Das).</p>
      <nav>
        <a href="/#/portal/pyq-papers">Sign In Free to Open Board PYQ Papers</a> |
        <a href="/sample-papers/">Free Sample Question Papers</a> |
        <a href="/notes/">Study Notes Hub</a>
      </nav>
    </main>
  `.trim();

const renderLogicLabShowcaseFallbackHtml = () =>
  `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <nav><a href="/">Home</a> &rsaquo; <span>Logic Gate Lab</span></nav>
      <h1>Pi &amp; Pixels Logic Gate Lab — Interactive Boolean Circuit Simulator &amp; K-Map Minimizer</h1>
      <p>Build and simulate digital logic circuits online with AND, OR, NOT, NAND, NOR, XOR, and XNOR gates (2–4 inputs). Auto-generate circuits from Boolean expressions, minimize to SOP/POS, verify Truth Tables, and export A4 PDF lab reports for ISC Class 11 &amp; 12 Computer Science.</p>
      <nav>
        <a href="/#/portal/logic-lab">Sign In Free to Launch Logic Gate Lab</a> |
        <a href="/notes/class-12/">ISC Class 12 Boolean Algebra &amp; K-Map Notes</a>
      </nav>
    </main>
  `.trim();

const renderHomeFallbackHtml = (syllabus, allSamplePapers) => {
  const classLinks = syllabus
    .filter((c) => c.topics?.length > 0)
    .map(
      (cls) =>
        `<li><a href="/notes/${cls.id}/">${escapeHtml(cls.board)} ${escapeHtml(cls.label)} Computer Science Notes</a></li>`
    )
    .join('');

  const sampleLinks = allSamplePapers
    .slice(0, 12)
    .map(
      (p) =>
        `<li><a href="/sample-papers/${p.classId}/${p.id}/">${escapeHtml(
          p.examTitle || p.shortLabel
        )} (${escapeHtml(p.board)} ${escapeHtml(p.maxMarks)} Marks)</a></li>`
    )
    .join('');

  return `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <h1>Pi &amp; Pixels — ICSE, ISC &amp; CBSE Computer Science Coaching by Subhasis Sir (Subhasis Das)</h1>
      <p>Pi &amp; Pixels is an Academy of Computer Science in Shyamnagar, West Bengal guided by Subhasis Das (Subhasis Sir). Structured courses for ICSE &amp; ISC (Classes VI–XII), CBSE (Classes IX–XII), B.Tech, BCA, MCA, B.Sc CS, Artificial Intelligence, and Data Science.</p>
      <p>Proven ICSE Computer Applications excellence with multiple 100/100 scores and 91+ batch averages (91.08 in 2026, 92.26 in 2025).</p>
      <section>
        <h2>Free Study Hub, Sample Papers &amp; Tools</h2>
        <ul>
          <li><a href="/notes/">ICSE &amp; ISC Computer Science Study Hub (Classes 8–12)</a></li>
          <li><a href="/sample-papers/">Free ICSE &amp; ISC Sample Question Papers (Classes 8–12)</a></li>
          <li><a href="/pyqs/">ICSE Class 10 &amp; ISC Class 12 Board PYQ Papers (2023–2026)</a></li>
          <li><a href="/logic-lab/">Interactive Logic Gate Lab &amp; Boolean Circuit Simulator</a></li>
          ${classLinks}
          <li><a href="/school.html">School Batch Admissions &amp; Inquiry</a></li>
        </ul>
      </section>
      ${
        sampleLinks
          ? `<section><h2>Featured Free Sample Papers</h2><ul>${sampleLinks}</ul></section>`
          : ''
      }
    </main>
  `.trim();
};

const renderSchoolFallbackHtml = () =>
  `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <h1>ICSE, ISC &amp; CBSE Computer Science Admissions — Subhasis Sir (Pi &amp; Pixels)</h1>
      <p>Admissions open for upcoming ICSE, ISC, and CBSE Computer Science batches guided by Subhasis Das (Subhasis Sir) at Pi &amp; Pixels, Shyamnagar, West Bengal.</p>
      <p>Includes chapter-wise study notes, free sample question papers, Java &amp; Python dry-run mastery, interactive MCQ practice, and timed digital tests.</p>
      <nav>
        <a href="/">Pi &amp; Pixels Home</a> |
        <a href="/notes/">Free ICSE &amp; ISC Study Notes</a> |
        <a href="/sample-papers/">Free Sample Papers</a>
      </nav>
    </main>
  `.trim();

const injectSeoIntoTemplate = (
  template,
  { title, description, keywords, canonicalUrl, ogType = 'article', jsonLd, bodyHtml }
) => {
  // Normalize any relative ./assets/ paths so nested folders always resolve cleanly
  let html = template
    .replace(/(src|href)="\.\/assets\//g, '$1="/assets/')
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(title)}</title>`);

  // Strip homepage meta, OG, Twitter, canonical, and JSON-LD tags so subpages never inherit duplicates
  html = html
    .replace(/<meta\s+name="(?:description|keywords)"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, '');

  const metaTags = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    keywords?.length ? `<meta name="keywords" content="${escapeHtml(keywords.join(', '))}" />` : '',
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="Pi & Pixels" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    jsonLd ? `<script type="application/ld+json">${safeJsonLd(jsonLd)}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', () => `    ${metaTags}\n  </head>`);
  html = injectSeoNoscript(html, bodyHtml);
  return html;
};

const writePage = async (relDir, html) => {
  const fullDir = path.join(DIST_DIR, relDir);
  await fs.mkdir(fullDir, { recursive: true });
  await fs.writeFile(path.join(fullDir, 'index.html'), html, 'utf8');
};

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf8');

  // Load syllabus & paper helpers using Vite's resolver (handles extensionless imports cleanly)
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });

  let SYLLABUS = [];
  let STATIC_PYQ_PAPERS = [];
  let mergeStaticAndCloudPyqPapers = null;

  try {
    const syllabusMod = await vite.ssrLoadModule('/src/data/syllabusData.js');
    SYLLABUS = syllabusMod.SYLLABUS || [];

    try {
      const pyqDataMod = await vite.ssrLoadModule('/src/data/pyqPapersData.js');
      STATIC_PYQ_PAPERS = pyqDataMod.STATIC_PYQ_PAPERS || [];
    } catch {
      STATIC_PYQ_PAPERS = [];
    }

    const pyqSyncMod = await vite.ssrLoadModule('/src/utils/pyqPaperSync.js');
    mergeStaticAndCloudPyqPapers = pyqSyncMod.mergeStaticAndCloudPyqPapers;
  } finally {
    await vite.close();
  }

  // Fetch published cloud Sample Papers so static HTML & sitemap stay synced with Admin uploads
  const cloudSampleDocs = await fetchPublicSamplePapersFromFirestore();
  const samplePapersByClass = {};
  const allSamplePapers = [];

  for (const cls of SAMPLE_CLASS_META) {
    const merged = mergeStaticAndCloudPyqPapers
      ? mergeStaticAndCloudPyqPapers(STATIC_PYQ_PAPERS, cloudSampleDocs, cls.id, {
          paperKind: 'sample',
        })
      : [];
    samplePapersByClass[cls.id] = merged;
    allSamplePapers.push(...merged);
  }

  const sitemapUrls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${SITE_URL}/notes/`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${SITE_URL}/sample-papers/`, priority: '0.95', changefreq: 'weekly' },
    { loc: `${SITE_URL}/pyqs/`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${SITE_URL}/logic-lab/`, priority: '0.85', changefreq: 'monthly' },
  ];

  // Include standalone public landing page (school.html) and inject crawlable <noscript> fallback HTML
  const schoolPath = path.join(DIST_DIR, 'school.html');
  try {
    await fs.access(schoolPath);
    const schoolRaw = await fs.readFile(schoolPath, 'utf8');
    const updatedSchoolHtml = injectSeoNoscript(schoolRaw, renderSchoolFallbackHtml());
    await fs.writeFile(schoolPath, updatedSchoolHtml, 'utf8');
    sitemapUrls.push({ loc: `${SITE_URL}/school.html`, priority: '0.85', changefreq: 'weekly' });
  } catch {
    // school.html not present in dist/
  }

  let generatedCount = 0;

  // 1. Generate /notes/index.html
  const hubCanonical = `${SITE_URL}/notes/`;
  const hubHtml = injectSeoIntoTemplate(template, {
    title: 'ICSE & ISC Computer Science Notes — Subhasis Sir | Pi & Pixels',
    description:
      'Free chapter-wise ICSE & ISC Computer Science, Java, and Python notes (Classes 8–12) with diagrams and solved questions by Subhasis Sir (Subhasis Das).',
    keywords: [
      'ICSE Computer Science notes',
      'ISC Computer Science notes',
      'Subhasis Sir Computer Science',
      'Subhasis Sir Computer',
      'Subhasis Das',
      'Pi & Pixels',
    ],
    canonicalUrl: hubCanonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Pi & Pixels Study Hub — ICSE & ISC Computer Science Notes',
      description:
        'Free chapter-wise ICSE & ISC Computer Science study notes for Classes 8–12 by Subhasis Sir (Subhasis Das).',
      url: hubCanonical,
    },
    bodyHtml: renderNotesHubHtml(SYLLABUS),
  });
  await writePage('notes', hubHtml);
  generatedCount++;

  // 2. Generate /notes/<classId>/index.html and /notes/<classId>/<subtopicSlug>/index.html
  for (const cls of SYLLABUS) {
    if (!cls.topics || cls.topics.length === 0) continue;

    const classRel = path.join('notes', cls.id);
    const classCanonical = `${SITE_URL}/notes/${cls.id}/`;
    const classDescription = `Complete ${cls.board} ${cls.label} Computer Science syllabus notes, diagrams, Java/Python programs, and practice questions by Subhasis Sir (Subhasis Das) at Pi & Pixels.`;

    const classHtml = injectSeoIntoTemplate(template, {
      title: `${cls.board} ${cls.label} Computer Science Notes — Pi & Pixels`,
      description: classDescription,
      keywords: [
        `${cls.board} ${cls.label} Computer Science`,
        `${cls.board} ${cls.label} Computer`,
        `Subhasis Sir ${cls.board} ${cls.label}`,
        ...cls.topics.map((t) => t.title),
      ],
      canonicalUrl: classCanonical,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: `${cls.board} ${cls.label} Computer Science`,
        description: classDescription,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'Pi & Pixels',
          sameAs: SITE_URL,
        },
      },
      bodyHtml: renderClassIndexHtml(cls),
    });

    await writePage(classRel, classHtml);
    sitemapUrls.push({ loc: classCanonical, priority: '0.85', changefreq: 'weekly' });
    generatedCount++;

    for (const topic of cls.topics) {
      for (const sub of topic.subtopics || []) {
        const subSlug = getSubtopicSlug(sub);
        const subRel = path.join('notes', cls.id, subSlug);
        const subCanonical = `${SITE_URL}/notes/${cls.id}/${subSlug}/`;

        const title =
          sub.seo?.title ||
          `${sub.title} — ${cls.board} ${cls.label} CS | Pi & Pixels`;
        const description =
          sub.seo?.description ||
          topic.seo?.description ||
          `Study ${sub.title} (${topic.title}) for ${cls.board} ${cls.label} Computer Science with clear notes, code examples & solved questions by Subhasis Sir (Subhasis Das).`;
        const keywords = [
          ...(sub.seo?.keywords || []),
          ...(topic.seo?.keywords || []),
          `${cls.board} ${cls.label} Computer Science`,
          'Subhasis Sir',
          'Pi & Pixels',
        ];

        const jsonLd = [
          {
            '@context': 'https://schema.org',
            '@type': 'LearningResource',
            name: sub.seo?.h1 || sub.title,
            description,
            url: subCanonical,
            educationalLevel: `${cls.board} ${cls.label}`,
            author: {
              '@type': 'Person',
              name: 'Subhasis Das',
              alternateName: 'Subhasis Sir',
            },
            publisher: {
              '@type': 'EducationalOrganization',
              name: 'Pi & Pixels',
              url: SITE_URL,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Study Hub', item: `${SITE_URL}/notes/` },
              { '@type': 'ListItem', position: 3, name: `${cls.label} (${cls.board})`, item: classCanonical },
              { '@type': 'ListItem', position: 4, name: sub.title, item: subCanonical },
            ],
          },
        ];

        const subHtml = injectSeoIntoTemplate(template, {
          title,
          description,
          keywords: [...new Set(keywords)],
          canonicalUrl: subCanonical,
          ogType: 'article',
          jsonLd,
          bodyHtml: renderSubtopicHtml(cls, topic, sub, subCanonical),
        });

        await writePage(subRel, subHtml);
        sitemapUrls.push({ loc: subCanonical, priority: '0.8', changefreq: 'monthly' });
        generatedCount++;
      }
    }
  }

  // 3. Generate /sample-papers/ Hub, Class Hubs, and Individual Sample Paper Static SEO Pages
  const sampleHubCanonical = `${SITE_URL}/sample-papers/`;
  const sampleHubHtml = injectSeoIntoTemplate(template, {
    title: 'Free ICSE & ISC Computer Science Sample Papers (Classes 8–12) | Pi & Pixels',
    description:
      'Download free ICSE Class 8, 9, 10 Computer Applications and ISC Class 11, 12 Computer Science Sample Question Papers in authentic CISCE exam format by Subhasis Sir (Pi & Pixels).',
    keywords: [
      'ICSE Class 10 Computer Applications sample paper PDF',
      'ISC Class 12 Computer Science sample paper PDF',
      'ICSE Class 9 Computer sample paper',
      'ISC Class 11 Computer Science sample paper',
      'Free ICSE Computer mock paper',
      'Subhasis Sir Pi & Pixels',
    ],
    canonicalUrl: sampleHubCanonical,
    ogType: 'website',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Pi & Pixels Free ICSE & ISC Computer Sample Question Papers',
        description:
          'Free CISCE pattern Computer Applications and Computer Science Sample Question Papers for Classes 8–12 by Subhasis Sir.',
        url: sampleHubCanonical,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Sample Papers', item: sampleHubCanonical },
        ],
      },
    ],
    bodyHtml: renderSamplePapersHubHtml(samplePapersByClass),
  });
  await writePage('sample-papers', sampleHubHtml);
  generatedCount++;

  for (const clsMeta of SAMPLE_CLASS_META) {
    const papers = samplePapersByClass[clsMeta.id] || [];
    const clsCanonical = `${SITE_URL}/sample-papers/${clsMeta.id}/`;
    const clsDesc = `Free ${clsMeta.maxMarks}-mark ${clsMeta.board} ${clsMeta.label} ${clsMeta.subject} Sample Question Papers by Subhasis Sir (Pi & Pixels). Export printable Question Paper PDFs free and sign in to unlock model solutions.`;

    const clsHtml = injectSeoIntoTemplate(template, {
      title: `${clsMeta.board} ${clsMeta.label} ${clsMeta.subject} Sample Papers (Free PDF) | Pi & Pixels`,
      description: clsDesc,
      keywords: [
        `${clsMeta.board} ${clsMeta.label} ${clsMeta.subject} sample paper`,
        `${clsMeta.board} ${clsMeta.label} Computer sample paper PDF`,
        `${clsMeta.board} ${clsMeta.label} mock paper free`,
        'Subhasis Sir',
        'Pi & Pixels',
      ],
      canonicalUrl: clsCanonical,
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `${clsMeta.board} ${clsMeta.label} ${clsMeta.subject} Sample Papers`,
          description: clsDesc,
          url: clsCanonical,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Sample Papers', item: sampleHubCanonical },
            { '@type': 'ListItem', position: 3, name: `${clsMeta.label} (${clsMeta.board})`, item: clsCanonical },
          ],
        },
      ],
      bodyHtml: renderSampleClassIndexHtml(clsMeta, papers),
    });

    await writePage(path.join('sample-papers', clsMeta.id), clsHtml);
    sitemapUrls.push({ loc: clsCanonical, priority: '0.9', changefreq: 'weekly' });
    generatedCount++;

    for (const paper of papers) {
      const paperCanonical = `${SITE_URL}/sample-papers/${clsMeta.id}/${paper.id}/`;
      const paperTitle = `${paper.examTitle || paper.shortLabel} (${clsMeta.board} ${clsMeta.label}) — Free PDF | Pi & Pixels`;
      const paperDesc = `Free ${clsMeta.board} ${clsMeta.label} ${paper.subject} Sample Question Paper (${paper.maxMarks} Marks, ${paper.timeAllowed}) by Subhasis Sir at Pi & Pixels. Export printable PDF and sign in free for step-by-step solutions.`;

      const paperJsonLd = [
        {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: paper.examTitle || paper.shortLabel,
          description: paperDesc,
          url: paperCanonical,
          educationalLevel: `${clsMeta.board} ${clsMeta.label}`,
          learningResourceType: 'Practice Exam / Sample Question Paper',
          isAccessibleForFree: true,
          author: {
            '@type': 'Person',
            name: 'Subhasis Das',
            alternateName: 'Subhasis Sir',
          },
          publisher: {
            '@type': 'EducationalOrganization',
            name: 'Pi & Pixels',
            url: SITE_URL,
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Sample Papers', item: sampleHubCanonical },
            { '@type': 'ListItem', position: 3, name: `${clsMeta.label} (${clsMeta.board})`, item: clsCanonical },
            { '@type': 'ListItem', position: 4, name: paper.shortLabel || paper.examTitle, item: paperCanonical },
          ],
        },
      ];

      const paperHtml = injectSeoIntoTemplate(template, {
        title: paperTitle,
        description: paperDesc,
        keywords: [
          `${clsMeta.board} ${clsMeta.label} ${paper.shortLabel || 'Sample Paper'}`,
          `${clsMeta.board} ${clsMeta.label} ${paper.subject} sample paper PDF`,
          paper.paperCode || '',
          'Subhasis Sir',
          'Pi & Pixels',
        ].filter(Boolean),
        canonicalUrl: paperCanonical,
        ogType: 'article',
        jsonLd: paperJsonLd,
        bodyHtml: renderSamplePaperHtml(paper, clsMeta, papers, paperCanonical),
      });

      await writePage(path.join('sample-papers', clsMeta.id, paper.id), paperHtml);
      sitemapUrls.push({ loc: paperCanonical, priority: '0.85', changefreq: 'monthly' });
      generatedCount++;
    }
  }

  // 4. Generate static showcase pages for /pyqs/ and /logic-lab/ (prevents 404s on refresh + boosts SEO)
  const pyqsCanonical = `${SITE_URL}/pyqs/`;
  const pyqsHtml = injectSeoIntoTemplate(template, {
    title: 'ICSE Class 10 & ISC Class 12 Computer Board PYQ Papers (2023–2026) | Pi & Pixels',
    description:
      'Verified ICSE Class 10 Computer Applications and ISC Class 12 Computer Science Board Question Papers (2023–2026) with step-by-step solutions by Subhasis Sir at Pi & Pixels.',
    keywords: [
      'ICSE Class 10 Computer Applications PYQ',
      'ISC Class 12 Computer Science PYQ',
      'ICSE 2025 2026 Computer question paper',
      'ISC 2025 2026 Computer Science paper',
      'Pi & Pixels',
    ],
    canonicalUrl: pyqsCanonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'ICSE & ISC Computer Science Board PYQ Papers (2023–2026)',
      url: pyqsCanonical,
    },
    bodyHtml: renderPyqsShowcaseFallbackHtml(),
  });
  await writePage('pyqs', pyqsHtml);
  generatedCount++;

  const logicLabCanonical = `${SITE_URL}/logic-lab/`;
  const logicLabHtml = injectSeoIntoTemplate(template, {
    title: 'Logic Gate Lab — Free Boolean Circuit Simulator & K-Map Minimizer | Pi & Pixels',
    description:
      'Interactive Logic Gate Simulator for ISC Class 11 & 12 Computer Science: build circuits with 7 IEEE gates, auto-generate from Boolean expressions, minimize SOP/POS, and export PDF lab reports.',
    keywords: [
      'Logic Gate Simulator online',
      'ISC Class 12 Boolean Algebra circuit simulator',
      'SOP POS minimizer truth table',
      'Pi & Pixels Logic Gate Lab',
    ],
    canonicalUrl: logicLabCanonical,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Pi & Pixels Logic Gate Lab',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      url: logicLabCanonical,
    },
    bodyHtml: renderLogicLabShowcaseFallbackHtml(),
  });
  await writePage('logic-lab', logicLabHtml);
  generatedCount++;

  // 5. Inject crawlable semantic fallback HTML into <noscript id="seo-fallback"> in dist/index.html
  const updatedHomeHtml = injectSeoNoscript(
    template,
    renderHomeFallbackHtml(SYLLABUS, allSamplePapers)
  );
  await fs.writeFile(templatePath, updatedHomeHtml, 'utf8');

  // 6. Write dist/sitemap.xml
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(
    `✅ SEO build complete: generated ${generatedCount} static HTML pages (${allSamplePapers.length} sample papers synced) + homepage/school <noscript> fallbacks + sitemap.xml (${sitemapUrls.length} URLs).`
  );
}

run().catch((err) => {
  console.error('❌ SEO generation failed:', err);
  process.exit(1);
});
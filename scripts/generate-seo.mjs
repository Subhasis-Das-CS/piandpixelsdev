import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const SITE_URL = 'https://piandpixels.in';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const TODAY = new Date().toISOString().slice(0, 10);

const escapeHtml = (str = '') =>
  String(str)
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

// Render semantic, crawlable HTML for non-JS crawlers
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

const renderHomeFallbackHtml = (syllabus) => {
  const classLinks = syllabus
    .filter((c) => c.topics?.length > 0)
    .map(
      (cls) =>
        `<li><a href="/notes/${cls.id}/">${escapeHtml(cls.board)} ${escapeHtml(cls.label)} Computer Science Notes</a></li>`
    )
    .join('');

  return `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <h1>Pi &amp; Pixels — ICSE, ISC &amp; CBSE Computer Science Coaching by Subhasis Sir (Subhasis Das)</h1>
      <p>Pi &amp; Pixels is an Academy of Computer Science in Shyamnagar, West Bengal guided by Subhasis Das (Subhasis Sir). Structured courses for ICSE &amp; ISC (Classes VI–XII), CBSE (Classes IX–XII), B.Tech, BCA, MCA, B.Sc CS, Artificial Intelligence, and Data Science.</p>
      <p>Proven ICSE Computer Applications excellence with multiple 100/100 scores and 91+ batch averages (91.08 in 2026, 92.26 in 2025).</p>
      <section>
        <h2>Free Study Hub &amp; Resources</h2>
        <ul>
          <li><a href="/notes/">ICSE &amp; ISC Computer Science Study Hub (Classes 8–12)</a></li>
          ${classLinks}
          <li><a href="/school.html">School Batch Admissions &amp; Inquiry</a></li>
        </ul>
      </section>
    </main>
  `.trim();
};

const renderSchoolFallbackHtml = () =>
  `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <h1>ICSE, ISC &amp; CBSE Computer Science Admissions — Subhasis Sir (Pi &amp; Pixels)</h1>
      <p>Admissions open for upcoming ICSE, ISC, and CBSE Computer Science batches guided by Subhasis Das (Subhasis Sir) at Pi &amp; Pixels, Shyamnagar, West Bengal.</p>
      <p>Includes chapter-wise study notes, Java &amp; Python dry-run mastery, interactive MCQ practice, and timed digital tests.</p>
      <nav>
        <a href="/">Pi &amp; Pixels Home</a> |
        <a href="/notes/">Free ICSE &amp; ISC Study Notes</a>
      </nav>
    </main>
  `.trim();

const injectSeoIntoTemplate = (
  template,
  { title, description, keywords, canonicalUrl, ogType = 'article', jsonLd, bodyHtml }
) => {
  // Normalize any relative ./assets/ paths so nested /notes/.../ folders always resolve cleanly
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

  // Load src/data/syllabusData.js using Vite's resolver (handles extensionless imports cleanly)
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });

  let SYLLABUS = [];
  try {
    const mod = await vite.ssrLoadModule('/src/data/syllabusData.js');
    SYLLABUS = mod.SYLLABUS || [];
  } finally {
    await vite.close();
  }

  const sitemapUrls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${SITE_URL}/notes/`, priority: '0.9', changefreq: 'weekly' },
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

  let generatedCount = 1;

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

  // 3. Inject crawlable semantic fallback HTML into <noscript id="seo-fallback"> in dist/index.html
  const updatedHomeHtml = injectSeoNoscript(template, renderHomeFallbackHtml(SYLLABUS));
  await fs.writeFile(templatePath, updatedHomeHtml, 'utf8');

  // 4. Write dist/sitemap.xml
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
  console.log(`✅ SEO build complete: generated ${generatedCount} static HTML pages + homepage/school <noscript> fallbacks + sitemap.xml (${sitemapUrls.length} URLs).`);
}

run().catch((err) => {
  console.error('❌ SEO generation failed:', err);
  process.exit(1);
});
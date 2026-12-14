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

// Render semantic, crawlable HTML for Googlebot (replaced cleanly when React mounts)
const renderSubtopicHtml = (cls, topic, subtopic, canonicalUrl) => {
  const h1 = subtopic.seo?.h1 || `${subtopic.title} — ${cls.label} (${cls.board}) | Pi & Pixels`;
  const introDesc =
    subtopic.seo?.description ||
    `Complete ${cls.label} (${cls.board}) notes on ${topic.title}: ${subtopic.title} by Subhasis Das at Pi & Pixels.`;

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
      <h1>${escapeHtml(cls.label)} (${escapeHtml(cls.board)}) Computer Science Notes — Pi &amp; Pixels</h1>
      <p>Complete chapter-wise ${escapeHtml(cls.board)} ${escapeHtml(cls.label)} study notes, diagrams, programs, and solved questions by Subhasis Das.</p>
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
      <h1>Pi &amp; Pixels Study Hub — ICSE &amp; ISC Computer Science Notes (Classes 8–12)</h1>
      <p>Free structured study notes, SVG diagrams, solved Java &amp; Python programs, and exam MCQs by Subhasis Das.</p>
      ${classBlocks}
    </main>
  `.trim();
};

const injectSeoIntoTemplate = (template, { title, description, keywords, canonicalUrl, jsonLd, bodyHtml }) => {
  // Normalize any relative ./assets/ paths so nested /notes/.../ folders always resolve cleanly
  let html = template
    .replace(/(src|href)="\.\/assets\//g, '$1="/assets/')
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);

  // Remove existing description/canonical if present to avoid duplicates
  html = html
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="keywords"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');

  const metaTags = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    keywords?.length ? `<meta name="keywords" content="${escapeHtml(keywords.join(', '))}" />` : '',
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="Pi & Pixels — Academy of Computer Science" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${metaTags}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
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

  // Check if standalone practice.html or school.html exist in dist/
  for (const extra of ['practice.html', 'school.html']) {
    try {
      await fs.access(path.join(DIST_DIR, extra));
      sitemapUrls.push({ loc: `${SITE_URL}/${extra}`, priority: '0.8', changefreq: 'weekly' });
    } catch {
      // Optional file not present
    }
  }

  // 1. Generate /notes/index.html
  const hubCanonical = `${SITE_URL}/notes/`;
  const hubHtml = injectSeoIntoTemplate(template, {
    title: 'ICSE & ISC Computer Science Study Notes (Classes 8–12) | Pi & Pixels',
    description:
      'Free chapter-wise ICSE & ISC Computer Studies, Computer Applications (Java/Python), and Computer Science notes with diagrams and solved questions by Subhasis Das.',
    keywords: ['ICSE Computer Applications notes', 'ISC Computer Science notes', 'Pi and Pixels', 'Subhasis Das'],
    canonicalUrl: hubCanonical,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Pi & Pixels Study Hub',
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
    const classHtml = injectSeoIntoTemplate(template, {
      title: `${cls.label} (${cls.board}) Computer Notes & Solved Questions | Pi & Pixels`,
      description: `Complete ${cls.board} ${cls.label} syllabus notes, diagrams, Java/Python programs, and practice MCQs curated by Subhasis Das.`,
      keywords: [
        `${cls.board} ${cls.label} Computer`,
        `${cls.label} ${cls.board} Notes`,
        ...cls.topics.map((t) => t.title),
      ],
      canonicalUrl: classCanonical,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: `${cls.label} (${cls.board}) Computer Science`,
        provider: { '@type': 'Organization', name: 'Pi & Pixels', sameAs: SITE_URL },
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
          `${sub.title} — ${topic.title} (${cls.board} ${cls.label}) | Pi & Pixels`;
        const description =
          sub.seo?.description ||
          topic.seo?.description ||
          `Study ${sub.title} under ${topic.title} for ${cls.board} ${cls.label} with clear notes, examples, and solved exam questions by Subhasis Das.`;
        const keywords = [
          ...(sub.seo?.keywords || []),
          ...(topic.seo?.keywords || []),
          `${cls.board} ${cls.label}`,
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
            author: { '@type': 'Person', name: 'Subhasis Das' },
            publisher: { '@type': 'Organization', name: 'Pi & Pixels', url: SITE_URL },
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
          jsonLd,
          bodyHtml: renderSubtopicHtml(cls, topic, sub, subCanonical),
        });

        await writePage(subRel, subHtml);
        sitemapUrls.push({ loc: subCanonical, priority: '0.8', changefreq: 'monthly' });
        generatedCount++;
      }
    }
  }

  // 3. Write dist/sitemap.xml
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
  console.log(`✅ SEO build complete: generated ${generatedCount} static HTML pages + sitemap.xml (${sitemapUrls.length} URLs).`);
}

run().catch((err) => {
  console.error('❌ SEO generation failed:', err);
  process.exit(1);
});
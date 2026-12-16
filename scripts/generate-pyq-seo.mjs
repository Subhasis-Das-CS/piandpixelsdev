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

const buildSeoPage = (
  baseHtml,
  { title, description, keywords = [], canonicalUrl, jsonLd, fallbackBodyHtml }
) => {
  const seoHeadTags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    keywords.length ? `<meta name="keywords" content="${escapeHtml(keywords.join(', '))}" />` : '',
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Pi &amp; Pixels" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta property="og:image" content="${SITE_URL}/logo.png" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}/logo.png" />`,
    jsonLd ? `<script type="application/ld+json">${safeJsonLd(jsonLd)}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  let html = baseHtml
    .replace(/(src|href)="\.\/assets\//g, '$1="/assets/')
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name=["'](?:description|keywords)["'][^>]*>\s*/gi, '')
    .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi, '')
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\s*/gi, '')
    .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, '')
    .replace(/<script\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>\s*/gi, '')
    .replace('</head>', () => `    ${seoHeadTags}\n  </head>`);

  html = injectSeoNoscript(html, fallbackBodyHtml);
  return html;
};

const writePage = async (relDir, html) => {
  const fullDir = path.join(DIST_DIR, relDir);
  await fs.mkdir(fullDir, { recursive: true });
  await fs.writeFile(path.join(fullDir, 'index.html'), html, 'utf8');
};

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const baseHtml = await fs.readFile(templatePath, 'utf8');

  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });

  let PYQ_TRACKS = [];
  let PYQ_PAPER_CATALOG = [];
  let PYQ_FAQS = [];
  try {
    const mod = await vite.ssrLoadModule('/src/data/pyqSeoCatalog.js');
    PYQ_TRACKS = mod.PYQ_TRACKS || [];
    PYQ_PAPER_CATALOG = mod.PYQ_PAPER_CATALOG || [];
    PYQ_FAQS = mod.PYQ_FAQS || [];
  } finally {
    await vite.close();
  }

  const newSitemapEntries = [];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PYQ_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  // 1. Main /pyqs/ Hub Page
  const hubUrl = `${SITE_URL}/pyqs/`;
  const hubTitle =
    'ICSE Class 10 & ISC Class 12 Board PYQ Papers (2023–2026) with Solutions | Pi & Pixels';
  const hubDesc =
    'Solve official ICSE Class 10 Computer Applications and ISC Class 12 Computer Science board question papers (2023–2026) in real exam format with hidden solutions, Java programs, VDTs & SVG K-Maps.';

  const hubLinksHtml = PYQ_PAPER_CATALOG.map(
    (p) =>
      `<li><a href="/pyqs/${p.trackSlug}/${p.year}/">${escapeHtml(p.examTitle)} — ${escapeHtml(
        p.subject
      )} (${escapeHtml(p.paperCode)})</a></li>`
  ).join('');

  const hubFallback = `
    <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
      <nav><a href="/">Home</a> &rsaquo; <span>Board PYQ Papers (2023–2026)</span></nav>
      <h1>${escapeHtml(hubTitle)}</h1>
      <p>${escapeHtml(hubDesc)}</p>
      <h2>Available Official CISCE Board Question Papers</h2>
      <ul>${hubLinksHtml}</ul>
      <p><a href="/#/portal/pyq-papers">Sign In Free to Pi &amp; Pixels Student Portal to Solve All Papers</a></p>
    </main>
  `.trim();

  await writePage(
    'pyqs',
    buildSeoPage(baseHtml, {
      title: hubTitle,
      description: hubDesc,
      keywords: [
        'ICSE Class 10 Computer Applications PYQ',
        'ISC Class 12 Computer Science PYQ',
        'ICSE 2026 2025 2024 2023 solved board papers',
        'ISC 2026 2025 2024 2023 solved board papers',
        'Subhasis Sir Pi and Pixels',
      ],
      canonicalUrl: hubUrl,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: hubTitle,
          description: hubDesc,
          url: hubUrl,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Board PYQ Papers', item: hubUrl },
          ],
        },
        faqSchema,
      ],
      fallbackBodyHtml: hubFallback,
    })
  );
  newSitemapEntries.push({ loc: hubUrl, priority: '0.95', changefreq: 'weekly' });

  // 2. Board Track Hub Pages (/pyqs/icse-class-10/ & /pyqs/isc-class-12/)
  for (const track of PYQ_TRACKS) {
    const trackUrl = `${SITE_URL}/pyqs/${track.slug}/`;
    const trackPapers = PYQ_PAPER_CATALOG.filter((p) => p.trackSlug === track.slug);
    const listHtml = trackPapers
      .map(
        (p) =>
          `<li><a href="/pyqs/${track.slug}/${p.year}/">${escapeHtml(p.examTitle)} (${escapeHtml(
            p.paperCode
          )}) — ${escapeHtml(p.questionCountLabel)}</a></li>`
      )
      .join('');

    const trackFallback = `
      <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
        <nav><a href="/">Home</a> &rsaquo; <a href="/pyqs/">Board PYQ Papers</a> &rsaquo; <span>${escapeHtml(
          track.board
        )} ${escapeHtml(track.classLabel)}</span></nav>
        <h1>${escapeHtml(track.seoTitle)}</h1>
        <p>${escapeHtml(track.seoDescription)}</p>
        <p><strong>Exam Structure:</strong> ${escapeHtml(track.structureSummary)}</p>
        <ul>${listHtml}</ul>
        <p><a href="/#/portal/pyq-papers">Sign In Free to Open Full Question Papers &amp; Hidden Solutions</a></p>
      </main>
    `.trim();

    await writePage(
      path.join('pyqs', track.slug),
      buildSeoPage(baseHtml, {
        title: track.seoTitle,
        description: track.seoDescription,
        keywords: track.keywords,
        canonicalUrl: trackUrl,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: track.seoTitle,
            description: track.seoDescription,
            url: trackUrl,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Board PYQ Papers', item: hubUrl },
              {
                '@type': 'ListItem',
                position: 3,
                name: `${track.board} ${track.classLabel}`,
                item: trackUrl,
              },
            ],
          },
        ],
        fallbackBodyHtml: trackFallback,
      })
    );
    newSitemapEntries.push({ loc: trackUrl, priority: '0.9', changefreq: 'weekly' });
  }

  // 3. Individual Year Pages (/pyqs/icse-class-10/2026/, /pyqs/isc-class-12/2026/, etc.)
  for (const paper of PYQ_PAPER_CATALOG) {
    const paperUrl = `${SITE_URL}/pyqs/${paper.trackSlug}/${paper.year}/`;
    const trackUrl = `${SITE_URL}/pyqs/${paper.trackSlug}/`;
    const highlightsHtml = paper.highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join('');
    const samplesHtml = paper.sampleQuestions
      .map(
        (sq) =>
          `<article><h3>${escapeHtml(sq.tag)}</h3><p>${escapeHtml(sq.prompt)}</p></article>`
      )
      .join('\n');

    const paperFallback = `
      <main style="max-width:900px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;line-height:1.6;">
        <nav>
          <a href="/">Home</a> &rsaquo;
          <a href="/pyqs/">Board PYQ Papers</a> &rsaquo;
          <a href="/pyqs/${paper.trackSlug}/">${escapeHtml(paper.board)} ${escapeHtml(
      paper.classLabel
    )}</a> &rsaquo;
          <span>${paper.year}</span>
        </nav>
        <h1>${escapeHtml(paper.examTitle)} — ${escapeHtml(paper.subject)} (${escapeHtml(
      paper.paperCode
    )})</h1>
        <p>${escapeHtml(paper.seoDescription)}</p>
        <p>Maximum Marks: ${paper.maxMarks} | Time Allowed: ${escapeHtml(paper.timeAllowed)}</p>
        <h2>Topics &amp; Programs Covered</h2>
        <ul>${highlightsHtml}</ul>
        <h2>Sample Questions From This Official Paper</h2>
        ${samplesHtml}
        <p><a href="/#/portal/pyq-papers">Sign In Free to View Full ${escapeHtml(
          paper.board
        )} ${paper.year} Paper &amp; Hidden Solutions</a></p>
      </main>
    `.trim();

    await writePage(
      path.join('pyqs', paper.trackSlug, String(paper.year)),
      buildSeoPage(baseHtml, {
        title: paper.seoTitle,
        description: paper.seoDescription,
        keywords: [
          `${paper.board} ${paper.year} ${paper.subject} question paper`,
          `${paper.board} ${paper.classLabel} ${paper.year} solved paper`,
          paper.paperCode,
          `${paper.board} ${paper.classLabel} Computer PYQ`,
          'Subhasis Sir',
          'Pi & Pixels',
        ],
        canonicalUrl: paperUrl,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'LearningResource',
            name: `${paper.examTitle} — ${paper.subject} (${paper.paperCode})`,
            description: paper.seoDescription,
            url: paperUrl,
            educationalLevel: `${paper.board} ${paper.classLabel}`,
            learningResourceType: 'Board Examination Question Paper',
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
              { '@type': 'ListItem', position: 2, name: 'Board PYQ Papers', item: hubUrl },
              {
                '@type': 'ListItem',
                position: 3,
                name: `${paper.board} ${paper.classLabel}`,
                item: trackUrl,
              },
              { '@type': 'ListItem', position: 4, name: String(paper.year), item: paperUrl },
            ],
          },
        ],
        fallbackBodyHtml: paperFallback,
      })
    );
    newSitemapEntries.push({ loc: paperUrl, priority: '0.88', changefreq: 'monthly' });
  }

  // 4. Append all generated /pyqs/... URLs to dist/sitemap.xml if not already present
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  try {
    let xml = await fs.readFile(sitemapPath, 'utf8');
    let added = 0;
    const toAppend = [];
    for (const entry of newSitemapEntries) {
      if (!xml.includes(`<loc>${entry.loc}</loc>`)) {
        toAppend.push(
          `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
        );
        added++;
      }
    }
    if (toAppend.length > 0) {
      xml = xml.replace('</urlset>', () => `${toAppend.join('\n')}\n</urlset>`);
      await fs.writeFile(sitemapPath, xml, 'utf8');
    }
    console.log(
      `[pyq-seo] Generated ${newSitemapEntries.length} static PYQ SEO pages + added ${added} URL(s) to dist/sitemap.xml.`
    );
  } catch {
    console.log(
      `[pyq-seo] Generated ${newSitemapEntries.length} static PYQ SEO pages (sitemap.xml not found yet).`
    );
  }
}

run().catch((err) => {
  console.error('[pyq-seo] Failed:', err);
  process.exit(1);
});

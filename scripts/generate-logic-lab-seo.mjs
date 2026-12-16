import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://piandpixels.in';
const PAGE_PATH = '/logic-lab/';
const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  'Logic Gate Lab — Free Boolean Expression to Circuit Generator & Minimizer | Pi & Pixels';
const DESCRIPTION =
  'Build and simulate digital logic circuits online with AND, OR, NOT, NAND, NOR, XOR & XNOR gates (2–4 inputs). Auto-generate circuits from Boolean expressions, minimize SOP/POS via Quine–McCluskey, inspect 2^n truth tables & export A4 PDF lab reports.';
const KEYWORDS =
  'Logic Gate Simulator, Boolean Expression to Circuit Generator, Boolean Expression Minimizer, SOP POS Minimizer, Quine McCluskey, Truth Table Generator, ISC Class 11 12 Computer Science, Digital Logic Lab, Pi and Pixels, Subhasis Das';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('[logic-lab-seo] dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf8');

const safeJsonLd = (obj) => JSON.stringify(obj).replace(/<\//g, '<\\/');

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Pi & Pixels Logic Gate Lab',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web Browser',
    url: CANONICAL_URL,
    description: DESCRIPTION,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    creator: {
      '@type': 'Organization',
      name: 'Pi & Pixels — Academy of Computer Science',
      url: SITE_URL,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Pi & Pixels', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Logic Gate Lab', item: CANONICAL_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Is the Pi & Pixels Logic Gate Lab free to use?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, students can access the full Logic Gate Lab for free inside the Pi & Pixels Student Portal using Google Sign-In.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I generate a logic circuit directly from a Boolean expression?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Enter any Boolean expression to auto-generate the visual circuit on screen, or minimize it into Minimal SOP and Minimal POS using Quine–McCluskey and build the minimized circuit.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I export my logic circuit and truth table as PDF?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. One-click Export PDF produces an A4 Lab Report containing the vector circuit diagram, Boolean expressions, Cardinal SOP/POS, Canonical forms, and the full truth table.',
        },
      },
    ],
  },
];

const seoHeadTags = `
    <title>${TITLE}</title>
    <meta name="description" content="${DESCRIPTION}" />
    <meta name="keywords" content="${KEYWORDS}" />
    <link rel="canonical" href="${CANONICAL_URL}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Pi &amp; Pixels" />
    <meta property="og:title" content="${TITLE}" />
    <meta property="og:description" content="${DESCRIPTION}" />
    <meta property="og:url" content="${CANONICAL_URL}" />
    <meta property="og:image" content="${SITE_URL}/logo.png" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${TITLE}" />
    <meta name="twitter:description" content="${DESCRIPTION}" />
    <meta name="twitter:image" content="${SITE_URL}/logo.png" />
    <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
`;

const crawlableFallbackHtml = `
  <main style="font-family:system-ui,sans-serif;max-width:900px;margin:0 auto;padding:32px;color:#0f172a;">
    <h1>Pi &amp; Pixels Logic Gate Lab — Visual Circuit Simulator, Expression Builder &amp; Minimizer</h1>
    <p>${DESCRIPTION}</p>
    <h2>Key Features</h2>
    <ul>
      <li>All 7 IEEE Logic Gates: AND, OR, NOT, NAND, NOR, XOR, and XNOR with 2, 3, and 4 input pins.</li>
      <li>Boolean Expression to Circuit Auto-Generator supporting standard symbols and implicit multiplication.</li>
      <li>Exact Quine–McCluskey + Petrick's Method Boolean Minimizer showing Minimal SOP, Minimal POS, and gate-count reduction.</li>
      <li>Interactive 2^n Truth Table with Cardinal SOP (Σ), Cardinal POS (Π), and Canonical algebraic forms.</li>
      <li>One-click A4 PDF Lab Report export with vector circuit diagram, expressions, cardinals, and truth table.</li>
      <li>Built for ICSE, ISC Class 11–12 Computer Science, CBSE, and B.Tech / BCA / MCA Digital Logic courses.</li>
    </ul>
    <p><a href="${SITE_URL}/#/portal/logic-lab">Sign In &amp; Launch Pi &amp; Pixels Logic Gate Lab</a></p>
  </main>
`;

// Strip inherited homepage head metadata, normalize asset paths, inject Logic Lab head tags,
// and place crawlable fallback HTML strictly inside <noscript id="seo-fallback"> (never inside #root)
let outputHtml = baseHtml
  .replace(/(src|href)="\.\/assets\//g, '$1="/assets/')
  .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
  .replace(/<meta\s+name=["'](?:description|keywords)["'][^>]*>\s*/gi, '')
  .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi, '')
  .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\s*/gi, '')
  .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, '')
  .replace(/<script\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>\s*/gi, '')
  .replace('</head>', () => `${seoHeadTags}\n  </head>`);

const noscriptTag = `<noscript id="seo-fallback">${crawlableFallbackHtml}</noscript>`;
if (/<noscript\s+id=["']seo-fallback["'][^>]*>[\s\S]*?<\/noscript>/i.test(outputHtml)) {
  outputHtml = outputHtml.replace(
    /<noscript\s+id=["']seo-fallback["'][^>]*>[\s\S]*?<\/noscript>/i,
    () => noscriptTag
  );
} else {
  outputHtml = outputHtml.replace(/<\/body>/i, () => `    ${noscriptTag}\n  </body>`);
}

const outDir = path.join(distDir, 'logic-lab');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), outputHtml, 'utf8');
console.log('[logic-lab-seo] Generated dist/logic-lab/index.html');

// Automatically append https://piandpixels.in/logic-lab/ to dist/sitemap.xml if present
const sitemapPath = path.join(distDir, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  if (!xml.includes(CANONICAL_URL)) {
    const today = new Date().toISOString().slice(0, 10);
    const entry = `  <url>\n    <loc>${CANONICAL_URL}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>\n</urlset>`;
    const updatedXml = xml.replace('</urlset>', () => entry);
    fs.writeFileSync(sitemapPath, updatedXml, 'utf8');
    console.log('[logic-lab-seo] Added /logic-lab/ to dist/sitemap.xml');
  } else {
    console.log('[logic-lab-seo] /logic-lab/ already present in dist/sitemap.xml');
  }
}
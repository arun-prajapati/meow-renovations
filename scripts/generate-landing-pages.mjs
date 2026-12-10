#!/usr/bin/env node
/**
 * Builds the service landing pages listed in the SEO fix pack (Section 3) as real HTML files.
 *
 *   node scripts/generate-landing-pages.mjs
 *
 * Each page reuses the site's own blog page shell, so header, footer and styles match.
 * It writes <slug>.html at the site root and adds the URL to sitemap.xml. Safe to re-run.
 * The wording only uses facts from the fix pack and the live site (no prices, offers or claims).
 * The client team can change the text in PAGES below and re-run it.
 *
 * Needs Node 18+. No npm packages.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CONFIG = {
  "SITE_URL": "https://meowrenovations.com",
  "BRAND": "Meow Renovations",
  "LOGO_URL": "https://meowrenovations.com/images/icon-192.png",
  "DEFAULT_OG_IMAGE": "https://meowrenovations.com/images/og-image.jpg",
  "TEMPLATE": "blog-details.html",
  "LAYOUT": "detail"
};

// Page text. Edit here and re-run the script.
const PAGES = [
  {
    "slug": "limewash-painting-singapore",
    "title": "Limewash Painting Singapore - Meow Renovations",
    "description": "Limewash and curved interior finishes for HDB, condo and landed homes in Singapore. Send photos on WhatsApp to plan your wall refresh.",
    "h1": "Limewash Painting in Singapore",
    "sections": [
      {
        "p": [
          "Meow Renovations does limewash and curved interior finishes for HDB, condo and landed homes in Singapore."
        ]
      },
      {
        "h2": "What we do",
        "ul": [
          "Limewash walls",
          "Limewash arches",
          "Softened wall edges and niches"
        ]
      },
      {
        "p": [
          "Send photos of your space on WhatsApp and we will help you plan your wall refresh."
        ]
      }
    ],
    "cta": {
      "href": "https://wa.me/6587713358?text=Hi%20Meow%20Renovations!%20I%27d%20like%20to%20plan%20a%20project.",
      "label": "Send photos on WhatsApp"
    },
    "related": [
      {
        "href": "/blogs/limewash-and-painting-for-singapore-homes-1796023998.html",
        "label": "Limewash and painting for Singapore homes"
      },
      {
        "href": "/blogs/refresh-your-walls-before-chinese-new-year-1796025748.html",
        "label": "Refresh your walls before Chinese New Year"
      }
    ],
    "more": [
      {
        "href": "/hdb-renovation-singapore.html",
        "label": "HDB renovation and painting in Singapore"
      },
      {
        "href": "/commercial-fit-out-singapore.html",
        "label": "Commercial fit-out in Singapore"
      },
      {
        "href": "/blog.html",
        "label": "All renovation and painting guides"
      }
    ]
  },
  {
    "slug": "hdb-renovation-singapore",
    "title": "HDB Renovation & Painting Singapore - Meow Renovations",
    "description": "Plan your HDB, condo or landed home renovation and painting with Meow Renovations. Tell us your layout and finishes on WhatsApp.",
    "h1": "HDB Renovation and Painting in Singapore",
    "sections": [
      {
        "p": [
          "Meow Renovations plans renovation for HDB, condominium and landed homes in Singapore, from layout and finishes to handover."
        ]
      },
      {
        "h2": "What we do",
        "ul": [
          "Home renovation planning",
          "Interior painting using Raffles Anti-Mould Paint"
        ]
      },
      {
        "p": [
          "Tell us your layout and the finishes you have in mind on WhatsApp, and we will go through the scope with you."
        ]
      }
    ],
    "cta": {
      "href": "https://wa.me/6587713358?text=Hi%20Meow%20Renovations!%20I%27d%20like%20to%20plan%20a%20project.",
      "label": "Tell us about your home on WhatsApp"
    },
    "related": [
      {
        "href": "/blogs/painting-services-in-singapore-plan-a-room-refresh-1796356489.html",
        "label": "Painting services in Singapore: plan a room refresh"
      },
      {
        "href": "/blogs/refresh-your-walls-before-chinese-new-year-1796025748.html",
        "label": "Refresh your walls before Chinese New Year"
      }
    ],
    "more": [
      {
        "href": "/limewash-painting-singapore.html",
        "label": "Limewash painting in Singapore"
      },
      {
        "href": "/commercial-fit-out-singapore.html",
        "label": "Commercial fit-out in Singapore"
      },
      {
        "href": "/blog.html",
        "label": "All renovation and painting guides"
      }
    ]
  },
  {
    "slug": "commercial-fit-out-singapore",
    "title": "Commercial Fit-Out Singapore - Meow Renovations",
    "description": "Fit-outs for salons, retail spaces and offices in Singapore. Share your floor plan, business needs and timeline for a project-specific scope.",
    "h1": "Commercial Fit-Out in Singapore",
    "sections": [
      {
        "p": [
          "Meow Renovations does fit-outs for salons, retail spaces and offices in Singapore."
        ]
      },
      {
        "p": [
          "Share your floor plan, what your business needs and your timeline, and we will scope the project around them."
        ]
      }
    ],
    "cta": {
      "href": "https://wa.me/6587713358?text=Hi%20Meow%20Renovations!%20I%27d%20like%20to%20plan%20a%20project.",
      "label": "Share your floor plan on WhatsApp"
    },
    "related": [
      {
        "href": "/blogs/commercial-fit-out-in-singapore-salons-shops-offices-1796699982.html",
        "label": "Commercial fit-out in Singapore: salons, shops, offices"
      }
    ],
    "more": [
      {
        "href": "/limewash-painting-singapore.html",
        "label": "Limewash painting in Singapore"
      },
      {
        "href": "/hdb-renovation-singapore.html",
        "label": "HDB renovation and painting in Singapore"
      },
      {
        "href": "/blog.html",
        "label": "All renovation and painting guides"
      }
    ]
  }
];


const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function setMeta(html, attr, key, value) {
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  const re = new RegExp(`<meta\\s+${attr}="${key.replace(/[:.]/g, "\\$&")}"[^>]*>`, "i");
  return re.test(html) ? html.replace(re, () => tag) : html.replace("</head>", () => `    ${tag}\n  </head>`);
}

function removeElementById(html, id) {
  const open = new RegExp(`<([a-z][a-z0-9]*)\\b[^>]*\\bid="${id}"[^>]*>`, "i").exec(html);
  if (!open) return html;
  const tag = open[1].toLowerCase();
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
  re.lastIndex = open.index + open[0].length;
  let depth = 1;
  let m;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) {
      const lineStart = html.lastIndexOf("\n", open.index);
      const start = /^\s*$/.test(html.slice(lineStart + 1, open.index)) ? lineStart : open.index;
      return html.slice(0, start) + html.slice(m.index + m[0].length);
    }
  }
  return html;
}

const link = (l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`;

function bodyHtml(page) {
  const sections = page.sections
    .map(
      (s) =>
        `${s.h2 ? `<h2>${esc(s.h2)}</h2>` : ""}` +
        (s.p || []).map((t) => `<p>${esc(t)}</p>`).join("") +
        (s.ul ? `<ul>${s.ul.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "")
    )
    .join("\n");
  const cta = page.cta ? `<p>${link(page.cta)}</p>` : "";
  const related = page.related?.length
    ? `<h2>Related guides</h2><ul>${page.related.map((l) => `<li>${link(l)}</li>`).join("")}</ul>`
    : "";
  const more = page.more?.length
    ? `<h2>More from ${esc(CONFIG.BRAND)}</h2><ul>${page.more.map((l) => `<li>${link(l)}</li>`).join("")}</ul>`
    : "";
  return `${sections}\n${cta}\n${related}\n${more}`;
}

function render(template, page) {
  const url = `${CONFIG.SITE_URL}/${page.slug}.html`;
  let html = template;
  html = html.replace(/<head>/i, () => `<head>\n    <base href="/" />`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${esc(page.title)}</title>`);
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.description);
  html = setMeta(html, "property", "og:type", "website");
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:image", CONFIG.DEFAULT_OG_IMAGE);
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.description);
  html = setMeta(html, "name", "twitter:image", CONFIG.DEFAULT_OG_IMAGE);
  html = removeElementById(html, "blog-not-found");
  html = html.replace(/href="index\.html#/g, 'href="/#').replace(/href="index\.html"/g, 'href="/"');
  html = html.replace(/\s*<meta\s+property="article:[a-z_]+"[^>]*>/gi, "");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: "en-SG",
        isPartOf: { "@id": `${CONFIG.SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${CONFIG.SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: page.h1, item: url },
        ],
      },
    ],
  };
  const head =
    `    <link rel="canonical" href="${esc(url)}" />\n` +
    `    <style>#blog-detail-skeleton{display:none}</style>\n` +
    `    <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>\n`;
  html = html.replace(/\s*<link\s+rel="canonical"[^>]*>/i, "");
  html = html.replace("</head>", () => `${head}  </head>`);

  let body;
  let containerRe;
  let wrap;
  if (CONFIG.LAYOUT === "inline") {
    body = `
        <article>
          <p class="crumbs"><a href="/">Home</a> / ${esc(page.h1)}</p>
          <h1 class="legal-title">${esc(page.h1)}</h1>
          <div class="legal-card"><div class="legal-content">${bodyHtml(page)}</div></div>
        </article>`;
    containerRe = /<div(\s+id="blogPost")([^>]*)>\s*<\/div>/i;
    wrap = (_, id, rest) => `<div${id} data-prerendered="1"${rest}>${body}</div>`;
  } else {
    body = `
      <a href="/" class="blog-detail__back">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M13 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Back to home
      </a>
      <h1 class="blog-detail__title">${esc(page.h1)}</h1>
      <div class="blog-detail__content bn-default-styles bn-root">${bodyHtml(page)}</div>
    `;
    containerRe = /<(div|article)(\s+id="blog-detail-content")([^>]*)>\s*<\/\1>/i;
    wrap = (_, tag, id, rest) => `<${tag}${id} data-prerendered="1"${rest}>${body}</${tag}>`;
  }
  if (!containerRe.test(html)) throw new Error("template has no empty content container");
  return html.replace(containerRe, wrap);
}

function addToSitemap(slugs) {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  let changed = false;
  for (const slug of slugs) {
    const loc = `${CONFIG.SITE_URL}/${slug}.html`;
    if (xml.includes(`<loc>${loc}</loc>`)) continue;
    const entry = `  <url><loc>${loc}</loc></url>\n`;
    xml = xml.replace("</urlset>", () => `${entry}</urlset>`);
    changed = true;
  }
  if (changed) fs.writeFileSync(file, xml);
}

const template = fs.readFileSync(path.join(ROOT, CONFIG.TEMPLATE), "utf8");
for (const page of PAGES) {
  const html = render(template, page);
  const file = path.join(ROOT, `${page.slug}.html`);
  if (fs.existsSync(file) && fs.readFileSync(file, "utf8") === html) continue;
  fs.writeFileSync(file, html);
  console.log(`wrote ${page.slug}.html`);
}
addToSitemap(PAGES.map((p) => p.slug));
console.log(`sitemap.xml has ${PAGES.length} landing page URL(s)`);

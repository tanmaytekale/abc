// Runs after `vite build`. Makes the site indexable:
//  - real, separate URLs for each tab (/, /events/, /abg/) with their own title, description, canonical, social tags
//  - JSON-LD (organization, events from luma, the grant) so search engines understand the content
//  - sitemap.xml and robots.txt
// Set SITE_URL to change the address (default is the GitHub Pages address).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const SITE = (process.env.SITE_URL || "https://tanmaytekale.github.io/abc").replace(/\/$/, "");
const dist = new URL("../dist/", import.meta.url);
const base = readFileSync(new URL("index.html", dist), "utf8");
const events = JSON.parse(readFileSync(new URL("../src/luma-events.json", import.meta.url), "utf8"));
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const ORG = {
  "@type": "Organization", "@id": SITE + "/#org", name: "ATLAS Builders Community", alternateName: "abc", url: SITE + "/",
  logo: SITE + "/favicon.svg", description: "ATLAS students who build real things, then find the people, the team and the backing to take them further.",
  sameAs: ["https://luma.com/user/abc_atlas", "https://instagram.com/atlas.builders.community", "https://x.com/builders_atlas", "https://linkedin.com/company/atlasbuilderscommunity"]
};
const eventLd = e => ({
  "@type": "Event", name: e.name, startDate: e.start, endDate: e.end, eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled", url: "https://luma.com/" + e.url, ...(e.cover ? { image: e.cover } : {}), ...(e.blurb ? { description: e.blurb } : {}),
  location: { "@type": "Place", name: e.address || e.city, address: { "@type": "PostalAddress", addressLocality: e.city, addressCountry: "IN" } },
  organizer: { "@id": SITE + "/#org" }
});
const GRANT = {
  "@type": "MonetaryGrant", name: "ATLAS Builders Grant (ABG)", url: SITE + "/abg/",
  description: "Money, mentoring and lab access for student-led technical projects at ATLAS.",
  funder: { "@id": SITE + "/#org" }, amount: { "@type": "MonetaryAmount", currency: "INR", minValue: 20000, maxValue: 100000 }
};

const PAGES = [
  { path: "", view: "home", title: "atlas builders community · abc",
    desc: "abc: designers, engineers, founders and future lawyers at ATLAS who build real things, then find the people, the team and the backing to take them further.",
    ld: [ORG, ...events.map(eventLd)] },
  { path: "events/", view: "events", title: "events · atlas builders community (abc)",
    desc: "Workshops, lectures and meetups from ATLAS Builders Community: upcoming events and everything we've already run.",
    ld: [ORG, ...events.map(eventLd)] },
  { path: "abg/", view: "abg", title: "ABG · ATLAS Builders Grant · abc",
    desc: "The ATLAS Builders Grant: Rs. 20,000 to Rs. 1,00,000 per project for student-led technical work at ATLAS. Who can apply, how it works, and the application form.",
    ld: [ORG, GRANT] }
];

for (const p of PAGES) {
  const url = SITE + "/" + p.path;
  const head = `
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="abc-view" content="${p.view}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/svg+xml" href="${SITE}/favicon.svg">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="ATLAS Builders Community">
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(p.title)}"><meta name="twitter:description" content="${esc(p.desc)}"><meta name="twitter:image" content="${SITE}/og.png">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": p.ld })}</script>`;
  const nav = `<noscript><nav aria-label="pages"><a href="${SITE}/">home</a> <a href="${SITE}/events/">events</a> <a href="${SITE}/abg/">ABG, the ATLAS Builders Grant</a> <a href="https://luma.com/user/abc_atlas">events on luma</a></nav><p>${esc(p.desc)}</p></noscript>`;
  let out = base
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace("</head>", head + "\n</head>")
    .replace(/<body([^>]*)>/, `<body$1>\n${nav}`);
  if (p.path) mkdirSync(new URL(p.path, dist), { recursive: true });
  writeFileSync(new URL(p.path + "index.html", dist), out);
}

const day = new Date().toISOString().slice(0, 10);
writeFileSync(new URL("sitemap.xml", dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map(p => `  <url><loc>${SITE}/${p.path}</loc><lastmod>${day}</lastmod></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(new URL("robots.txt", dist), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`[seo] wrote ${PAGES.length} pages, sitemap.xml, robots.txt for ${SITE}`);

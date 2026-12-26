/* =============================================================
   Pest Control Unit — static site build
   Run:  node build.mjs
   Outputs every .html page, sitemap.xml and robots.txt
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { page, faqSchema, serviceSchema, articleSchema } from './src/templates.mjs';
import { site, services, posts, generalFaqs } from './src/data.mjs';
import { home, about, servicesHub, serviceDetail } from './src/pages-core.mjs';
import {
  quote, contact, serviceAreas, faqs, reviewsPage, blog, blogPost, privacy, terms
} from './src/pages-more.mjs';

/* Output directory.
   `node build.mjs`        writes the pages next to the source (local preview)
   `node build.mjs dist`   writes a self-contained folder, assets included
                           (used by the Vercel build) */
const OUT = process.argv[2] ? path.resolve(process.cwd(), process.argv[2]) : process.cwd();
const written = [];

if (OUT !== process.cwd()) {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  fs.cpSync(path.join(process.cwd(), 'assets'), path.join(OUT, 'assets'), { recursive: true });
}

function write(slug, html) {
  fs.writeFileSync(path.join(OUT, slug), html, 'utf8');
  written.push(slug);
}

const clean = (s) => String(s).replace(/&amp;/g, '&').replace(/&/g, '&amp;');

/* ---------- Core pages ------------------------------------------------ */
write('index.html', page({
  slug: 'index.html',
  title: `Pest Control Melbourne | ${site.name} — Licensed &amp; Insured`,
  description: 'Professional pest control in Melbourne for homes and businesses. Cockroaches, ants, spiders, rodents, termites, bed bugs and more. Licensed, insured, warranty available. Free quote — call 0415 589 338.',
  body: home(),
  schema: [faqSchema(generalFaqs.slice(0, 6))]
}));

write('about.html', page({
  slug: 'about.html',
  title: `About Us | Melbourne Pest Control Experts | ${site.name}`,
  description: 'Pest Control Unit is a licensed, fully insured Melbourne pest control business servicing homes and businesses across metropolitan Melbourne with honest pricing and warranty backed treatments.',
  body: about()
}));

write('pest-control-services.html', page({
  slug: 'pest-control-services.html',
  title: 'Pest Control Services Melbourne | Residential &amp; Commercial',
  description: 'All pest control services in Melbourne — general treatments, ants, cockroaches, spiders, rodents, fleas, bed bugs, wasps, bees, termites, possums and end of lease treatments.',
  body: servicesHub()
}));

/* ---------- Service pages -------------------------------------------- */
for (const s of services) {
  write(`${s.slug}.html`, page({
    slug: `${s.slug}.html`,
    title: clean(s.metaTitle),
    description: s.metaDesc,
    body: serviceDetail(s),
    schema: [serviceSchema(s), faqSchema(s.faqs)]
  }));
}

/* ---------- Conversion + info pages ----------------------------------- */
write('quote.html', page({
  slug: 'quote.html',
  title: 'Get a Free Pest Control Quote | Melbourne | Book Online',
  description: 'Get a free, no obligation pest control quote in Melbourne. Answer a few quick questions and a licensed technician will confirm your fixed price and next available appointment.',
  body: quote()
}));

write('contact.html', page({
  slug: 'contact.html',
  title: 'Contact Us | Pest Control Melbourne | 0415 589 338',
  description: 'Contact Pest Control Unit for pest control anywhere in metropolitan Melbourne. Call 0415 589 338, email info@pestcontrolunit.au or send us a message.',
  body: contact()
}));

write('service-areas.html', page({
  slug: 'service-areas.html',
  title: 'Pest Control Service Areas | Melbourne Wide Coverage',
  description: 'Pest control across metropolitan Melbourne — inner suburbs, northern, eastern, western, south eastern, bayside and Mornington Peninsula. Check if we service your suburb.',
  body: serviceAreas()
}));

write('faqs.html', page({
  slug: 'faqs.html',
  title: 'Pest Control FAQs | Melbourne | Pricing, Safety &amp; Warranty',
  description: 'Answers to common pest control questions — pricing, safety around children and pets, how long treatments last, warranty cover and what happens on the day.',
  body: faqs(),
  schema: [faqSchema(generalFaqs)]
}));

write('reviews.html', page({
  slug: 'reviews.html',
  title: 'Reviews &amp; Testimonials | Pest Control Melbourne',
  description: 'Read reviews from Melbourne homeowners, renters and businesses who trust Pest Control Unit for licensed, warranty backed pest control.',
  body: reviewsPage()
}));

write('blog.html', page({
  slug: 'blog.html',
  title: 'Pest Control Tips &amp; Advice | Melbourne Pest Blog',
  description: 'Practical pest control tips for Melbourne homes and businesses from a licensed technician — cockroaches, rodents, termites, bed bugs and seasonal prevention advice.',
  body: blog()
}));

for (const p of posts) {
  write(`${p.slug}.html`, page({
    slug: `${p.slug}.html`,
    title: `${clean(p.title)} | ${site.name}`,
    description: p.metaDesc || p.excerpt,
    body: blogPost(p),
    schema: [articleSchema(p)]
  }));
}

write('privacy-policy.html', page({
  slug: 'privacy-policy.html',
  title: `Privacy Policy | ${site.name}`,
  description: 'How Pest Control Unit collects, uses, stores and protects your personal information in line with the Australian Privacy Principles.',
  body: privacy()
}));

write('terms-conditions.html', page({
  slug: 'terms-conditions.html',
  title: `Terms &amp; Conditions | ${site.name}`,
  description: 'Terms and conditions for pest control services provided by Pest Control Unit, including quotes, bookings, safety, warranty cover and payment.',
  body: terms()
}));

/* ---------- sitemap.xml ----------------------------------------------- */
const today = new Date().toISOString().slice(0, 10);
const priority = (slug) =>
  slug === 'index.html' ? '1.0'
    : slug === 'quote.html' || slug === 'contact.html' ? '0.9'
    : services.some(s => `${s.slug}.html` === slug) ? '0.8'
    : slug.includes('privacy') || slug.includes('terms') ? '0.3'
    : '0.7';

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${written.map(s => `  <url>
    <loc>${site.domain}/${s === 'index.html' ? '' : s}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${s === 'index.html' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${priority(s)}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemap, 'utf8');

fs.writeFileSync(path.join(OUT, 'robots.txt'),
`User-agent: *
Allow: /

Sitemap: ${site.domain}/sitemap.xml
`, 'utf8');

/* ---------- Done ------------------------------------------------------ */
console.log(`\n  ${written.length} pages built + sitemap.xml + robots.txt\n`);
written.forEach(w => console.log('   ✓ ' + w));
console.log('');

/* ---------- Standalone landing pages (Google Ads etc.) --------------- */
const standalonePages = ['rat-control.html', 'rat-control-thank-you.html'];
let copied = 0;
for (const sp of standalonePages) {
  const src = path.join(process.cwd(), sp);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(OUT, sp));
    copied++;
    console.log('   ✓ ' + sp + ' (standalone landing page)');
  }
}
if (copied) console.log(`  ${copied} standalone landing page(s) copied\n`);

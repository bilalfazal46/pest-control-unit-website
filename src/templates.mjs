/* =============================================================
   Layout + shared components
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { icon } from './icons.mjs';
import { illustration, pestMotif } from './illustrations.mjs';
import { site, services, generalFaqs } from './data.mjs';

const IMG_DIR = path.join(process.cwd(), 'assets', 'img');

/* ---------- Logo -----------------------------------------------------
   If the client's real logo file is present in assets/img (logo.png,
   logo.svg, logo.webp or logo.jpg) it is used automatically.
   Otherwise an inline SVG lockup built from the brand marks is shown.
   ------------------------------------------------------------------- */
function findLogoFile() {
  const names = ['logo.svg', 'logo.png', 'logo.webp', 'logo.jpg', 'logo.jpeg'];
  for (const n of names) {
    if (fs.existsSync(path.join(IMG_DIR, n))) return 'assets/img/' + n;
  }
  return null;
}
const LOGO_FILE = findLogoFile();

/* Vector recreation of the Pest Control Unit mark: shield + spider,
   blue lens sweep and crosshair. Replaced automatically the moment a
   real logo file is placed in assets/img/. */
const logoMark = (light = false) => {
  const dark = light ? '#ffffff' : '#303336';
  const blue = light ? '#7fbaff' : '#0f6fd1';
  const face = "'Plus Jakarta Sans','Segoe UI',Arial,sans-serif";
  return `
  <svg class="logo-svg" viewBox="0 0 600 196" width="600" height="196" role="img" aria-label="${site.name}">
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">

      <!-- shield outline -->
      <path d="M46 54 106 32l60 22v52c0 33-23 58-60 70-37-12-60-37-60-70Z"
            stroke="${dark}" stroke-width="9"/>

      <!-- blue lens sweep -->
      <path d="M16 56c66 22 118 66 138 122C86 166 36 122 16 56Z"
            stroke="${blue}" stroke-width="9"/>

      <!-- crosshair -->
      <circle cx="90" cy="122" r="31" stroke="${blue}" stroke-width="6.5"/>
      <path d="M90 80v18M90 146v18M48 122h18M114 122h18" stroke="${blue}" stroke-width="5"/>
      <circle cx="90" cy="122" r="14.5" fill="${blue}" stroke="none"/>

      <!-- spider -->
      <g stroke="${dark}" stroke-width="4.4">
        <path d="M121 40c-4-8-8-13-14-18M133 40c4-8 8-13 14-18"/>
        <path d="M117 56c-11-5-18-11-24-19M116 65c-12-1-19 0-27 3M117 74c-11 4-17 9-22 16M120 81c-6 6-10 12-13 20"/>
        <path d="M137 56c11-5 18-11 24-19M138 65c12-1 19 0 27 3M137 74c11 4 17 9 22 16M134 81c6 6 10 12 13 20"/>
      </g>
      <ellipse cx="127" cy="70" rx="11.5" ry="15" fill="${dark}" stroke="none"/>
      <circle cx="127" cy="48" r="7.5" fill="${dark}" stroke="none"/>
    </g>

    <!-- wordmark: tspans keep the two colours perfectly kerned -->
    <text x="206" y="112" font-family="${face}" font-weight="800" font-size="62"
          letter-spacing="-2.4" fill="${dark}">Pest<tspan dx="12" fill="${blue}">Control</tspan></text>
    <text x="588" y="156" text-anchor="end" font-family="${face}" font-weight="700"
          font-size="27" letter-spacing="15" fill="${dark}">UNIT</text>
  </svg>`;
};

export const logo = (light = false, cls = '') =>
  LOGO_FILE
    ? `<img src="${LOGO_FILE}" alt="${site.name} — pest control Melbourne" class="${cls}" width="220" height="70">`
    : `<span class="${cls} logo-inline">${logoMark(light)}</span>`;

/* ---------- Small helpers -------------------------------------------- */
export const phoneBtn = (cls = 'btn btn-call') =>
  `<a class="${cls}" href="${site.phoneHref}">${icon('phone')}<span>${site.phoneDisplay}</span></a>`;

export const quoteBtn = (label = 'Get a Free Quote', cls = 'btn btn-primary') =>
  `<a class="${cls}" href="quote.html">${label}${icon('arrow')}</a>`;

export const sectionHead = ({ eyebrow, title, text, center = false, cls = '' }) => `
  <div class="section-head ${center ? 'center' : ''} ${cls} reveal">
    ${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}
    <h2>${title}</h2>
    ${text ? `<p class="lead" style="margin-top:14px">${text}</p>` : ''}
  </div>`;

export const serviceCard = (s, delay = 0) => `
  <article class="card svc-card reveal" data-delay="${delay}">
    <a class="svc-thumb" href="${s.slug}.html" aria-hidden="true" tabindex="-1">${pestMotif(s.icon)}</a>
    <div class="svc-body">
      <h3>${s.name}</h3>
      <p>${s.short}</p>
      <a class="link-arrow" href="${s.slug}.html">Learn more ${icon('arrow')}</a>
    </div>
  </article>`;

export const checkList = (items, dark = false) => `
  <ul class="check-list ${dark ? 'on-dark' : ''}">
    ${items.map(i => `<li>${icon('checkCircle')}<span>${i}</span></li>`).join('')}
  </ul>`;

/* ---------- Visual content blocks ------------------------------------
   Used to break long copy into scannable, icon-led sections.
   ------------------------------------------------------------------- */

/* Quick facts strip — 3 or 4 icon tiles */
export const factRow = (items) => `
  <div class="fact-row">
    ${items.map((f, i) => `
      <div class="fact reveal" data-anim="up" data-delay="${i * 0.06}">
        <span class="f-ico">${icon(f.icon)}</span>
        <div><b>${f.value}</b><span>${f.label}</span></div>
      </div>`).join('')}
  </div>`;

/* Signs / symptoms as icon cards rather than a long bulleted list */
const SIGN_ICONS = ['search', 'target', 'clock', 'chat', 'home', 'doc', 'pin', 'leaf'];
export const signCards = (items) => `
  <div class="sign-grid">
    ${items.map((s, i) => `
      <div class="sign-card reveal" data-anim="up" data-delay="${(i % 3) * 0.07}">
        <span class="sign-ico">${icon(SIGN_ICONS[i % SIGN_ICONS.length])}</span>
        <p>${s}</p>
      </div>`).join('')}
  </div>`;

/* Numbered process steps with an icon per step */
const STEP_ICONS = ['search', 'doc', 'spray', 'shield'];
export const stepsBlock = (steps, icons = STEP_ICONS) => `
  <div class="steps">
    ${steps.map((s, i) => `
      <div class="step reveal" data-anim="up" data-delay="${i * 0.09}">
        <span class="step-line"></span>
        <span class="step-ico">${icon(icons[i % icons.length])}</span>
        <h3>${s.t}</h3>
        <p>${s.d}</p>
      </div>`).join('')}
  </div>`;

/* Scrolling band of pest icons — adds movement and colour between sections */
export const pestBand = () => {
  const items = services
    .filter(s => !['residential-pest-control', 'commercial-pest-control', 'general-pest-control'].includes(s.slug))
    .map(s => `<a class="pb-item" href="${s.slug}.html">${icon(s.icon)}<span>${s.nav}</span></a>`)
    .join('');
  return `
  <section class="pest-band" aria-label="Pests we treat">
    <div class="pb-track">
      <div class="pb-set">${items}</div>
      <div class="pb-set" aria-hidden="true">${items}</div>
    </div>
  </section>`;
};

export const faqList = (faqs, openFirst = true) => `
  <div class="faq-list">
    ${faqs.map((f, i) => `
      <details class="faq reveal"${openFirst && i === 0 ? ' open' : ''}>
        <summary>${f.q}</summary>
        <div class="faq-body">${f.a}</div>
      </details>`).join('')}
  </div>`;

export const mediaFrame = (imgFile, alt, note, scene = 'protection') => `
  <div class="media-frame reveal">
    ${illustration(scene)}
    <img src="assets/img/${imgFile}" alt="${alt}" loading="lazy"
         onerror="this.style.display='none'">
    ${note ? `<div class="media-note"><span class="mn-ico">${icon('checkCircle')}</span>
      <div><b>${note.title}</b><span>${note.text}</span></div></div>` : ''}
  </div>`;

export const ctaBand = (opts = {}) => `
  <section class="section-sm">
    <div class="container">
      <div class="cta-band reveal">
        <div class="cta-inner">
          <div>
            <h2>${opts.title || 'Got a pest problem? Let’s sort it today.'}</h2>
            <p>${opts.text || `Speak to a licensed Melbourne technician, get an honest recommendation and a fixed price — with no obligation.`}</p>
          </div>
          <div class="btn-row">
            ${phoneBtn('btn btn-lg btn-call')}
            <a class="btn btn-lg btn-ghost" href="quote.html">Get a Free Quote${icon('arrow')}</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;

/* ---------- Navigation ------------------------------------------------ */
const navServices = services;

/* Trim to a word boundary so menu descriptions never cut mid-word */
function trim(text, max) {
  const clean = text.split('—')[0].trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')) + '…';
}

const megaMenu = () => `
  <div class="mega">
    <ul class="mega-grid">
      ${navServices.map(s => `
        <li><a href="${s.slug}.html">
          <span class="m-ico">${icon(s.icon)}</span>
          <span><strong>${s.nav}</strong><span>${trim(s.short, 64)}</span></span>
        </a></li>`).join('')}
    </ul>
    <div class="mega-foot">
      <a class="link-arrow" href="pest-control-services.html">View all pest control services ${icon('arrow')}</a>
      ${phoneBtn('btn btn-sm btn-call')}
    </div>
  </div>`;

const NAV = [
  { href: 'index.html', label: 'Home' },
  { href: 'about.html', label: 'About' },
  { href: 'pest-control-services.html', label: 'Services', menu: true },
  { href: 'service-areas.html', label: 'Service Areas' },
  { href: 'reviews.html', label: 'Reviews' },
  { href: 'blog.html', label: 'Blog' },
  { href: 'contact.html', label: 'Contact' }
];

const header = (active) => `
<div class="topbar">
  <div class="container">
    <ul class="topbar-list">
      <li>${icon('phone')}<a href="${site.phoneHref}">${site.phoneDisplay}</a></li>
      <li>${icon('mail')}<a href="${site.emailHref}">${site.email}</a></li>
    </ul>
    <ul class="topbar-list topbar-badges">
      <li>${icon('clock')}<span>${site.hours}</span></li>
      <li>${icon('pin')}<span>Melbourne wide</span></li>
    </ul>
  </div>
</div>

<header class="site-header">
  <div class="container">
    <nav class="nav" aria-label="Main navigation">
      <a class="brand" href="index.html" aria-label="${site.name} home">${logo(false)}</a>
      <ul class="nav-list">
        ${NAV.map(n => `
          <li class="${n.menu ? 'has-menu' : ''}">
            <a class="nav-link ${active === n.href ? 'is-active' : ''}" href="${n.href}">
              ${n.label}${n.menu ? `<span class="chev">${icon('chevron')}</span>` : ''}
            </a>
            ${n.menu ? megaMenu() : ''}
          </li>`).join('')}
      </ul>
      <div class="nav-cta">
        <a class="btn btn-sm btn-outline" href="${site.phoneHref}">${icon('phone')}${site.phoneDisplay}</a>
        <a class="btn btn-sm btn-primary" href="quote.html">Free Quote</a>
        <button class="nav-toggle" data-nav-open aria-label="Open menu">${icon('menu')}</button>
      </div>
    </nav>
  </div>
</header>

<div class="mobile-nav" id="mobileNav" role="dialog" aria-modal="true" aria-label="Menu">
  <div class="mobile-panel">
    <div class="mobile-head">
      <a href="index.html" class="brand">${logo(false)}</a>
      <button class="m-close" data-nav-close aria-label="Close menu">${icon('close')}</button>
    </div>
    <ul class="mobile-list">
      ${NAV.filter(n => !n.menu).map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
    </ul>
    <details class="m-group" open>
      <summary>Pest Control Services ${icon('chevron')}</summary>
      <ul>
        <li><a href="pest-control-services.html">All services</a></li>
        ${navServices.map(s => `<li><a href="${s.slug}.html">${s.nav}</a></li>`).join('')}
      </ul>
    </details>
    <details class="m-group">
      <summary>More ${icon('chevron')}</summary>
      <ul>
        <li><a href="faqs.html">FAQs</a></li>
        <li><a href="quote.html">Get a Free Quote</a></li>
        <li><a href="privacy-policy.html">Privacy Policy</a></li>
        <li><a href="terms-conditions.html">Terms &amp; Conditions</a></li>
      </ul>
    </details>
    <div class="mobile-cta">
      ${phoneBtn('btn btn-call btn-block')}
      <a class="btn btn-primary btn-block" href="quote.html">Get a Free Quote</a>
    </div>
  </div>
</div>`;

/* ---------- Footer ---------------------------------------------------- */
const footerServices = services.slice(0, 9);

const footer = () => `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" aria-label="${site.name}">${logo(true)}</a>
        <p>Licensed, fully insured pest control for homes and businesses right across Melbourne — safe treatments, honest pricing and a warranty on eligible services.</p>
        <ul class="f-contact">
          <li>${icon('phone')}<a href="${site.phoneHref}">${site.phoneDisplay}</a></li>
          <li>${icon('mail')}<a href="${site.emailHref}">${site.email}</a></li>
          <li>${icon('pin')}<span>Servicing metropolitan Melbourne, VIC</span></li>
          <li>${icon('clock')}<span>${site.hours}</span></li>
        </ul>
        <div class="socials">
          <a href="${site.social.facebook}" aria-label="Facebook">${icon('facebook')}</a>
          <a href="${site.social.instagram}" aria-label="Instagram">${icon('instagram')}</a>
          <a href="${site.social.google}" aria-label="Google Business Profile">${icon('google')}</a>
        </div>
      </div>

      <div>
        <h4>Services</h4>
        <ul class="f-links">
          ${footerServices.map(s => `<li><a href="${s.slug}.html">${s.nav}</a></li>`).join('')}
          <li><a href="pest-control-services.html">All services</a></li>
        </ul>
      </div>

      <div>
        <h4>Company</h4>
        <ul class="f-links">
          <li><a href="about.html">About Us</a></li>
          <li><a href="service-areas.html">Service Areas</a></li>
          <li><a href="reviews.html">Reviews</a></li>
          <li><a href="blog.html">Pest Control Tips</a></li>
          <li><a href="faqs.html">FAQs</a></li>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="quote.html">Get a Free Quote</a></li>
        </ul>
      </div>

      <div>
        <h4>Popular Areas</h4>
        <ul class="f-links">
          <li><a href="service-areas.html">Melbourne CBD &amp; Inner</a></li>
          <li><a href="service-areas.html">Northern Suburbs</a></li>
          <li><a href="service-areas.html">Eastern Suburbs</a></li>
          <li><a href="service-areas.html">Western Suburbs</a></li>
          <li><a href="service-areas.html">South Eastern Suburbs</a></li>
          <li><a href="service-areas.html">Bayside &amp; Peninsula</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <span>&copy; <span data-year>2026</span> ${site.name}. All rights reserved. ${site.abn ? 'ABN ' + site.abn : ''}</span>
      <span>
        <a href="privacy-policy.html">Privacy Policy</a> &nbsp;·&nbsp;
        <a href="terms-conditions.html">Terms &amp; Conditions</a> &nbsp;·&nbsp;
        <a href="sitemap.xml">Sitemap</a>
      </span>
    </div>
  </div>
</footer>

<div class="call-bar">
  ${phoneBtn('btn btn-call')}
  <a class="btn btn-primary" href="quote.html">Free Quote</a>
</div>`;

/* ---------- Structured data ------------------------------------------ */
const localBusinessSchema = () => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'PestControlService',
  name: site.name,
  image: site.domain + '/assets/img/logo.png',
  '@id': site.domain,
  url: site.domain,
  telephone: site.phoneIntl,
  email: site.email,
  priceRange: '$$',
  address: { '@type': 'PostalAddress', addressLocality: 'Melbourne', addressRegion: 'VIC', addressCountry: 'AU' },
  areaServed: { '@type': 'City', name: 'Melbourne' },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '07:00', closes: '19:00'
  }],
  sameAs: Object.values(site.social).filter(u => u && u !== '#')
});

export const faqSchema = (faqs) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({
    '@type': 'Question',
    name: stripTags(f.q),
    acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) }
  }))
});

export const serviceSchema = (s) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: stripTags(s.name),
  provider: { '@type': 'LocalBusiness', name: site.name, telephone: site.phoneIntl },
  areaServed: { '@type': 'City', name: 'Melbourne' },
  url: `${site.domain}/${s.slug}.html`,
  description: s.metaDesc
});

export const articleSchema = (p) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: p.title,
  datePublished: p.date,
  author: { '@type': 'Organization', name: site.name },
  publisher: { '@type': 'Organization', name: site.name },
  mainEntityOfPage: `${site.domain}/${p.slug}.html`,
  description: p.metaDesc || p.excerpt
});

function stripTags(s) { return String(s).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&'); }

/* ---------- Page shell ------------------------------------------------ */
export function page({ title, description, slug, body, schema = [], bodyClass = '' }) {
  const canonical = `${site.domain}/${slug}`;
  const favicon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230f6fd1'/%3E%3Cpath d='M16 5 8 8v7c0 5.2 3.3 9 8 10.4 4.7-1.4 8-5.2 8-10.4V8Z' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linejoin='round'/%3E%3Cpath d='m12.4 15.6 2.6 2.6 5-5.4' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";
  return `<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0f6fd1">
<meta name="robots" content="index, follow">
<meta name="geo.region" content="AU-VIC">
<meta name="geo.placename" content="Melbourne">

<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="en_AU">
<meta property="og:image" content="${site.domain}/assets/img/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">

<link rel="icon" href="${favicon}">
<link rel="apple-touch-icon" href="${favicon}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/styles.css?v=224fbee7">
<link rel="stylesheet" href="assets/css/enhance.css?v=52423f82">

<script type="application/ld+json">${localBusinessSchema()}</script>
${schema.map(s => `<script type="application/ld+json">${s}</script>`).join('\n')}
</head>
<body class="${bodyClass}">
${header(slug)}
<main>
${body}
</main>
${footer()}
<script src="assets/js/config.js?v=10173be1" defer></script>
<script src="assets/js/enhance.js?v=795a1830" defer></script>
<script src="assets/js/main.js?v=662f421f" defer></script>
</body>
</html>`;
}

export { icon, site, generalFaqs };

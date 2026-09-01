/* =============================================================
   Page bodies — home, about, services hub, service detail
   ============================================================= */
import { icon, site } from './templates.mjs';
import {
  serviceCard, sectionHead, ctaBand, faqList, checkList, mediaFrame, phoneBtn,
  factRow, signCards, stepsBlock, pestBand
} from './templates.mjs';
import {
  services, serviceBySlug, trustBadges, whyPoints, homeProcess,
  regions, reviews, generalFaqs, posts, pestOptions
} from './data.mjs';

/* ---------- Shared blocks -------------------------------------------- */
export const trustStrip = () => `
<section class="trust-strip">
  <div class="container">
    <div class="trust-grid">
      ${trustBadges.map((b, i) => `
        <div class="trust-item reveal" data-delay="${i * 0.05}">
          <span class="t-ico">${icon(b.icon)}</span>
          <span>${b.text}</span>
        </div>`).join('')}
    </div>
  </div>
</section>`;

export const reviewCard = (r, delay = 0) => `
  <article class="review-card reveal" data-delay="${delay}">
    <div class="stars" aria-label="5 out of 5 stars">${icon('star').repeat(5)}</div>
    <blockquote>“${r.text}”</blockquote>
    <div class="review-meta">
      <span class="avatar">${(r.name || 'C').trim().charAt(0)}</span>
      <div>
        <b>${r.name}</b>
        <span>${r.suburb} · ${r.service}</span>
      </div>
      ${r.sample ? '<span class="tag tag-amber" style="margin-left:auto">Sample</span>' : ''}
    </div>
  </article>`;

export const pageHero = ({ title, text, crumbs = [], wide = false, buttons = true, extra = '' }) => `
<section class="page-hero ${wide ? 'wide' : ''}">
  <div class="container">
    ${crumbs.length ? `<ul class="crumbs">
      <li><a href="index.html">Home</a></li>
      ${crumbs.map((c, i) => i === crumbs.length - 1
        ? `<li>${c.label}</li>`
        : `<li><a href="${c.href}">${c.label}</a></li>`).join('')}
    </ul>` : ''}
    <h1>${title}</h1>
    ${text ? `<p>${text}</p>` : ''}
    ${buttons ? `<div class="btn-row">
      ${phoneBtn('btn btn-call')}
      <a class="btn btn-ghost" href="quote.html">Get a Free Quote${icon('arrow')}</a>
    </div>` : ''}
    ${extra}
  </div>
</section>`;

/* Quick-fact tiles shown under a service page headline */
export const serviceFacts = () => factRow([
  { icon: 'clock', value: 'Same / next day', label: 'Urgent jobs' },
  { icon: 'shield', value: 'Licensed &amp; insured', label: 'Every technician' },
  { icon: 'checkCircle', value: 'Warranty*', label: 'On eligible treatments' },
  { icon: 'money', value: 'Fixed price', label: 'Agreed before we start' }
]);

/* ---------- HOME ------------------------------------------------------ */
export const home = () => `
<section class="hero">
  <div class="container">
    <div class="hero-inner">
      <div class="hero-anim">
        <span class="hero-pill"><span class="dot"></span> Same day &amp; next day appointments available</span>
        <h1>Professional Pest Control <em>Melbourne</em></h1>
        <p class="hero-sub">Fast, reliable and effective pest control for homes and businesses. Licensed, fully insured, and safe around your family and pets — with a warranty on eligible treatments.</p>
        <div class="btn-row">
          <a class="btn btn-lg btn-call" href="${site.phoneHref}">${icon('phone')} Call Now — ${site.phoneDisplay}</a>
          <a class="btn btn-lg btn-ghost" href="quote.html">Get a Free Quote${icon('arrow')}</a>
        </div>
        <ul class="hero-points">
          <li>${icon('check')} Licensed technician</li>
          <li>${icon('check')} Fully insured</li>
          <li>${icon('check')} Melbourne wide</li>
          <li>${icon('check')} Warranty available*</li>
        </ul>
      </div>

      <aside class="hero-card">
        <h3>Book in 60 seconds</h3>
        <p class="hc-sub">Tell us what you are dealing with and we will take it from there.</p>
        <form action="quote.html" method="get">
          <div class="field">
            <label for="heroPest">What is the problem?</label>
            <select class="select" id="heroPest" name="pest" data-custom data-dark>
              ${pestOptions.map(p => `<option value="${p.value}">${p.label}</option>`).join('')}
            </select>
          </div>
          <button class="btn btn-primary btn-block" type="submit">Start my free quote${icon('arrow')}</button>
        </form>
        <div class="hc-stats">
          <div><b>7 days</b><span>Availability</span></div>
          <div><b>100%</b><span>Insured</span></div>
          <div><b>Free</b><span>Quotes</span></div>
        </div>
      </aside>
    </div>
  </div>
</section>

${trustStrip()}

${pestBand()}

<section class="section">
  <div class="container">
    ${sectionHead({
      eyebrow: 'Popular Services',
      title: 'Pest control services for every Melbourne pest problem',
      text: 'From a one off cockroach treatment to an annual termite inspection — every job is carried out by a licensed technician and priced up front.',
      center: true
    })}
    <div class="grid g-3">
      ${services.filter(s => !['residential-pest-control', 'commercial-pest-control'].includes(s.slug))
        .map((s, i) => serviceCard(s, (i % 3) * 0.08)).join('')}
    </div>
    <div class="center" style="margin-top:38px">
      <a class="btn btn-outline btn-lg" href="pest-control-services.html">View all pest control services${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    ${sectionHead({
      eyebrow: 'Who We Help',
      title: 'Homes and businesses, treated properly',
      center: true
    })}
    <div class="grid g-2">
      ${['residential-pest-control', 'commercial-pest-control'].map((slug, i) => {
        const s = serviceBySlug[slug];
        return `
        <article class="card reveal" data-delay="${i * 0.1}" style="padding:34px">
          <span class="svc-ico">${icon(s.icon)}</span>
          <h3 style="font-size:1.35rem">${s.name}</h3>
          <p style="color:var(--ink-500);margin:10px 0 18px">${s.short}</p>
          ${checkList(s.includes.slice(0, 4))}
          <div style="margin-top:22px">
            <a class="btn btn-outline" href="${s.slug}.html">Learn more${icon('arrow')}</a>
          </div>
        </article>`;
      }).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="split">
      <div>
        ${sectionHead({
          eyebrow: 'Why Pest Control Unit',
          title: 'Local, licensed and straight with you',
          text: 'We are a Melbourne pest control business built on doing the job properly the first time — the right treatment for the right pest, explained in plain language, at a price agreed before we start.'
        })}
        <div class="bullet-grid">
          ${whyPoints.map((w, i) => `
            <div class="reveal" data-delay="${i * 0.06}">
              <span class="svc-ico" style="width:44px;height:44px;border-radius:12px;margin-bottom:12px">${icon(w.icon)}</span>
              <h4>${w.t}</h4>
              <p class="small" style="color:var(--ink-500);margin-top:5px">${w.d}</p>
            </div>`).join('')}
        </div>
      </div>
      ${mediaFrame('why-us.jpg', 'Areas of a Melbourne home covered by a pest treatment', {
        title: 'Licensed &amp; fully insured',
        text: 'Every treatment carried out to Australian standards'
      }, 'house')}
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="container">
    ${sectionHead({
      eyebrow: 'How It Works',
      title: 'Four simple steps from problem to sorted',
      center: true
    })}
    ${stepsBlock(homeProcess, ['chat', 'calendar', 'spray', 'shield'])}
    <div class="stats mt-48">
      <div class="stat reveal"><b data-count="6">0</b><span>Melbourne regions serviced</span></div>
      <div class="stat reveal"><b data-count="14">0</b><span>Specialist pest services</span></div>
      <div class="stat reveal"><b>7am–7pm</b><span>Mon to Sat availability</span></div>
      <div class="stat reveal"><b>Free</b><span>No obligation quotes</span></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="split" style="margin-bottom:clamp(38px,4vw,64px)">
      <div>
        ${sectionHead({
          eyebrow: 'Service Areas',
          title: 'Melbourne wide pest control'
        })}
        <p class="lead">We cover metropolitan Melbourne six days a week — the inner suburbs, north, east, west, south east, bayside and the Mornington Peninsula.</p>
        ${checkList([
          'Same day and next day appointments for urgent jobs',
          'Technicians who know the pest pressure in your area',
          'No travel surcharge anywhere in metro Melbourne',
          'Early morning, after hours and Saturday bookings'
        ])}
        <div class="btn-row mt-32">
          <a class="btn btn-primary" href="service-areas.html">Check your suburb${icon('arrow')}</a>
          ${phoneBtn('btn btn-outline')}
        </div>
      </div>
      ${mediaFrame('melbourne.jpg', 'Melbourne regions serviced by Pest Control Unit', {
        title: '6 regions, 90+ suburbs',
        text: 'Melbourne wide, 6 days a week'
      }, 'map')}
    </div>
    <div class="grid g-3">
      ${regions.map((r, i) => `
        <div class="region-card reveal" data-delay="${(i % 3) * 0.08}">
          <h3>${icon('pin')} ${r.name}</h3>
          <ul>${r.suburbs.slice(0, 8).map(s => `<li>${s}</li>`).join('')}</ul>
        </div>`).join('')}
    </div>
    <div class="center" style="margin-top:34px">
      <a class="btn btn-outline" href="service-areas.html">Check if we cover your suburb${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    ${reviews.length
      ? `${sectionHead({ eyebrow: 'Reviews', title: 'What Melbourne customers say', center: true })}
         <div class="grid g-3">
           ${reviews.slice(0, 3).map((r, i) => reviewCard(r, i * 0.08)).join('')}
         </div>
         <div class="center" style="margin-top:34px">
           <a class="btn btn-outline" href="reviews.html">Read more reviews${icon('arrow')}</a>
         </div>`
      : `${sectionHead({ eyebrow: 'Our Promise', title: 'What every customer gets from us', center: true })}
         <div class="grid g-3">
           ${[
             { i: 'clock', t: 'We turn up when we say', d: 'A confirmed appointment window and a call when we are on the way. No all day waiting around.' },
             { i: 'money', t: 'The price does not change', d: 'What we quote is what you pay. Any extra work is discussed and agreed before we do it.' },
             { i: 'checkCircle', t: 'We come back if we need to', d: 'Eligible treatments carry a warranty period with a free re-service if activity returns.' }
           ].map((c, n) => `
             <div class="card reveal" data-delay="${n * 0.08}">
               <span class="svc-ico">${icon(c.i)}</span>
               <h3>${c.t}</h3>
               <p style="color:var(--ink-500);margin-top:8px">${c.d}</p>
             </div>`).join('')}
         </div>`}
  </div>
</section>

<section class="section">
  <div class="container container-narrow">
    ${sectionHead({ eyebrow: 'FAQs', title: 'Questions we get asked every day', center: true })}
    ${faqList(generalFaqs.slice(0, 6))}
    <div class="center" style="margin-top:28px">
      <a class="link-arrow" href="faqs.html">See all frequently asked questions ${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    ${sectionHead({ eyebrow: 'Pest Control Tips', title: 'From the blog', center: true })}
    <div class="grid g-3">
      ${posts.slice(0, 3).map((p, i) => postCard(p, i * 0.08)).join('')}
    </div>
  </div>
</section>

${ctaBand()}
`;

/* ---------- Blog card (shared) --------------------------------------- */
export const postCard = (p, delay = 0) => `
  <article class="card post-card reveal" data-delay="${delay}">
    <div class="post-thumb">${icon(p.icon)}</div>
    <div class="post-body">
      <div class="post-meta"><span class="tag">${p.category}</span><span>${p.dateLabel}</span></div>
      <h3>${p.title}</h3>
      <p>${p.excerpt}</p>
      <a class="link-arrow" href="${p.slug}.html">Read article ${icon('arrow')}</a>
    </div>
  </article>`;

/* ---------- ABOUT ----------------------------------------------------- */
export const about = () => `
${pageHero({
  title: 'Melbourne pest control done properly',
  text: 'Pest Control Unit is a local, licensed and fully insured pest management business servicing homes and businesses right across metropolitan Melbourne.',
  crumbs: [{ label: 'About Us' }],
  extra: factRow([
    { icon: 'pin', value: 'Melbourne owned', label: 'Local, not a franchise' },
    { icon: 'award', value: 'Licensed', label: 'Victorian technician' },
    { icon: 'shield', value: 'Fully insured', label: 'Public liability cover' },
    { icon: 'clock', value: '6 days a week', label: '7am–7pm, Mon to Sat' }
  ])
})}

${trustStrip()}

<section class="section">
  <div class="container">
    <div class="split">
      <div>
        ${sectionHead({
          eyebrow: 'About Us',
          title: 'A pest control business built on doing it right the first time'
        })}
        <p class="lead">Most people call a pest controller once, at a stressful moment — cockroaches in the kitchen the week before visitors arrive, something running across the ceiling at 2am, or a lease that has to be sorted before the bond is released.</p>
        <p>We built Pest Control Unit around that moment. You get a licensed technician who inspects properly, explains what is actually happening in plain language, gives you a fixed price before starting, and treats the source of the problem rather than the symptom. No scare tactics, no upselling you into a service you do not need, and no vague invoices.</p>
        <p>We work across Melbourne — inner suburbs, north, east, west, south east, bayside and the Peninsula — for homeowners, renters, landlords, property managers and businesses of every size.</p>
        <div class="btn-row mt-32">
          ${phoneBtn('btn btn-call')}
          <a class="btn btn-outline" href="quote.html">Get a free quote${icon('arrow')}</a>
        </div>
      </div>
      ${mediaFrame('about.jpg', 'Pest Control Unit protecting a Melbourne home', {
        title: 'Melbourne owned and operated',
        text: 'Servicing metropolitan Melbourne 6 days a week'
      }, 'protection')}
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    ${sectionHead({ eyebrow: 'Our Standards', title: 'What you can expect on every job', center: true })}
    <div class="grid g-3">
      ${whyPoints.map((w, i) => `
        <div class="card reveal" data-delay="${(i % 3) * 0.08}">
          <span class="svc-ico">${icon(w.icon)}</span>
          <h3>${w.t}</h3>
          <p style="color:var(--ink-500);margin-top:8px">${w.d}</p>
        </div>`).join('')}
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="container">
    <div class="split">
      <div>
        ${sectionHead({ eyebrow: 'Our Approach', title: 'Integrated pest management, not just spraying' })}
        <p class="lead">Anyone can spray a skirting board. Lasting control comes from understanding why the pest is there — the moisture, the food source, the entry point, the harbourage — and removing those conditions along with the pest.</p>
        ${signCards([
          'Identify the species correctly, because the treatment depends on it',
          'Find the entry points, nesting sites and conditions attracting them',
          'Use the least invasive effective method — gels and baits before broad sprays',
          'Apply registered products strictly at label rates',
          'Give you the prevention advice that stops it happening again',
          'Stand behind the work with a warranty on eligible treatments'
        ])}
      </div>
      ${mediaFrame('approach.jpg', 'Inspection zones across a Melbourne property', null, 'house')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container container-narrow">
    ${sectionHead({ eyebrow: 'FAQs', title: 'Good to know before you book', center: true })}
    ${faqList(generalFaqs.slice(0, 6))}
  </div>
</section>

${ctaBand({
  title: 'Talk to a licensed Melbourne technician today',
  text: 'Call us or send through the booking survey — we will tell you honestly what needs doing and what it will cost.'
})}
`;

/* ---------- SERVICES HUB ---------------------------------------------- */
export const servicesHub = () => `
${pageHero({
  title: 'Pest Control Services in Melbourne',
  text: 'Specialist treatments for every pest Melbourne homes and businesses deal with — carried out by a licensed, fully insured technician with a warranty on eligible services.',
  crumbs: [{ label: 'Pest Control Services' }],
  wide: true
})}

${trustStrip()}

<section class="section">
  <div class="container">
    ${sectionHead({
      eyebrow: 'By Property Type',
      title: 'Residential &amp; commercial pest management',
      center: true
    })}
    <div class="grid g-2">
      ${['residential-pest-control', 'commercial-pest-control'].map((slug, i) => {
        const s = serviceBySlug[slug];
        return `
        <article class="card reveal" data-delay="${i * 0.1}" style="padding:34px">
          <span class="svc-ico">${icon(s.icon)}</span>
          <h3 style="font-size:1.35rem">${s.name}</h3>
          <p style="color:var(--ink-500);margin:10px 0 18px">${s.short}</p>
          ${checkList(s.includes.slice(0, 4))}
          <div style="margin-top:22px"><a class="btn btn-outline" href="${s.slug}.html">Learn more${icon('arrow')}</a></div>
        </article>`;
      }).join('')}
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    ${sectionHead({
      eyebrow: 'By Pest',
      title: 'Specialist treatments for every pest',
      text: 'Not sure which service you need? Call us and describe what you are seeing — we will point you to the right treatment, or tell you if you do not need one at all.',
      center: true
    })}
    <div class="grid g-3">
      ${services.filter(s => !['residential-pest-control', 'commercial-pest-control'].includes(s.slug))
        .map((s, i) => serviceCard(s, (i % 3) * 0.06)).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="split media-last">
      ${mediaFrame('treatment-zones.jpg', 'Areas of a property covered during a pest treatment', {
        title: 'Inside and out',
        text: 'Roof void to fence line on every full treatment'
      }, 'house')}
      <div>
        ${sectionHead({ eyebrow: 'What We Cover', title: 'Every part of the property, not just the room you saw them in' })}
        <p class="lead">Pests live in the spaces you never look at. A treatment that only covers the kitchen bench leaves the colony untouched, so we work through the whole building envelope.</p>
        ${checkList([
          'Roof void — rodents, possums, spiders and wasp nests',
          'Wall cavities and voids — where cockroaches and ants shelter',
          'Kitchen, bathroom and laundry — the warm, damp harbourage areas',
          'Subfloor — termite activity, rodents and moisture problems',
          'External perimeter — the barrier that keeps them outside',
          'Eaves, weep holes, fence lines and garden beds'
        ])}
      </div>
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    ${sectionHead({ eyebrow: 'How It Works', title: 'What booking with us looks like', center: true })}
    ${stepsBlock(homeProcess, ['chat', 'calendar', 'spray', 'shield'])}
  </div>
</section>

${ctaBand({ title: 'Not sure which treatment you need?', text: 'Tell us what you are seeing and we will recommend the right service — no obligation, no pressure.' })}
`;

/* ---------- SERVICE DETAIL -------------------------------------------- */
export const serviceDetail = (s) => `
${pageHero({
  title: s.h1,
  text: s.heroSub,
  crumbs: [{ href: 'pest-control-services.html', label: 'Services' }, { label: s.name }],
  wide: true,
  extra: serviceFacts()
})}

${trustStrip()}

<section class="section">
  <div class="container">
    <div class="split narrow-media">
      <div>
        <span class="eyebrow">${s.name}</span>
        <h2>${s.name} you can actually rely on</h2>
        <div style="margin-top:18px">
          ${s.intro.map(p => `<p class="lead" style="margin-bottom:16px">${p}</p>`).join('')}
        </div>
        <div class="btn-row mt-32">
          ${phoneBtn('btn btn-call')}
          <a class="btn btn-outline" href="quote.html?pest=${s.slug}">Get a free quote${icon('arrow')}</a>
        </div>
      </div>
      ${mediaFrame(`${s.slug}.jpg`, `${s.name} in Melbourne`, {
        title: 'Warranty available*',
        text: 'Free re-service if activity returns'
      }, s.slug)}
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    <div class="split media-last">
      <div>
        ${sectionHead({ eyebrow: 'Signs &amp; Symptoms', title: s.signsTitle })}
        ${signCards(s.signs)}
        <div class="callout" style="margin-top:28px">
          <span class="co-ico">${icon('phone')}</span>
          <div>
            <h4>Seeing any of these?</h4>
            <p>Call ${site.phoneDisplay} for honest advice and a fixed price — most enquiries are answered in a couple of minutes.</p>
          </div>
        </div>
      </div>
      <div class="card reveal" style="padding:30px">
        <span class="tag">What's included</span>
        <h3 style="margin:14px 0 18px">Your ${s.name.toLowerCase()} service includes</h3>
        ${checkList(s.includes)}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Our Process', title: `How we handle ${s.name.toLowerCase()}`, center: true })}
    ${stepsBlock(s.process)}
  </div>
</section>

<section class="section section-dark">
  <div class="container">
    <div class="split">
      <div>
        ${sectionHead({ eyebrow: 'Pricing', title: 'Fixed price, agreed before we start' })}
        <p class="lead">Every property is different, so we price the job — not a generic package. What affects your quote:</p>
        ${checkList([
          'The pest and how established the problem is',
          'The size of the property and number of levels',
          'Internal only, external only, or a full treatment',
          'Access to the roof void and subfloor',
          'Whether a follow up visit is required',
          'Any warranty or ongoing program you choose'
        ], true)}
        <div class="btn-row mt-32">
          <a class="btn btn-primary" href="quote.html?pest=${s.slug}">Get my free quote${icon('arrow')}</a>
          ${phoneBtn('btn btn-ghost')}
        </div>
      </div>
      <div class="card" style="background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12)">
        <span class="tag tag-green">No obligation</span>
        <h3 style="color:#fff;margin:14px 0 10px">Why customers choose us</h3>
        <ul class="check-list on-dark">
          <li>${icon('checkCircle')}<span><b style="color:#fff">Licensed &amp; insured</b> — ${site.licence}</span></li>
          <li>${icon('checkCircle')}<span><b style="color:#fff">Family &amp; pet conscious</b> — registered products at label rates</span></li>
          <li>${icon('checkCircle')}<span><b style="color:#fff">Warranty backed</b> — free re-service on eligible treatments</span></li>
          <li>${icon('checkCircle')}<span><b style="color:#fff">Melbourne wide</b> — 6 days a week, ${site.hoursShort}</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container container-narrow">
    ${sectionHead({ eyebrow: 'FAQs', title: `${s.name} questions`, center: true })}
    ${faqList(s.faqs)}
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    ${sectionHead({ eyebrow: 'Related Services', title: 'You might also need', center: true })}
    <div class="grid g-3">
      ${s.related.map((slug, i) => serviceCard(serviceBySlug[slug], i * 0.08)).join('')}
    </div>
  </div>
</section>

${ctaBand({
  title: `Book your ${s.name.toLowerCase()} today`,
  text: `Licensed, insured and Melbourne wide — call ${site.phoneDisplay} or send the booking survey and we will get straight back to you.`
})}
`;

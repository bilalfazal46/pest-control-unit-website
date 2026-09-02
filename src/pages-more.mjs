/* =============================================================
   Page bodies — quote survey, contact, areas, faqs, reviews,
   blog, legal
   ============================================================= */
import { icon, site, sectionHead, ctaBand, faqList, checkList, phoneBtn, mediaFrame, factRow, signCards, stepsBlock, pestBand } from './templates.mjs';
import {
  services, regions, reviews, generalFaqs, posts,
  propertyTypes, pestOptions, urgencyOptions, sizeOptions,
  guarantees, verifySteps, firstCustomerOffer
} from './data.mjs';
import { pageHero, trustStrip, reviewCard, postCard } from './pages-core.mjs';

/* ---------- Choice tile helpers -------------------------------------- */
const tile = (type, name, opt) => `
  <label class="choice">
    <input type="${type}" name="${name}" value="${opt.value}">
    <span class="tick">${icon('check')}</span>
    ${opt.icon ? `<span class="c-ico">${icon(opt.icon)}</span>` : ''}
    <b>${opt.label}</b>
    ${opt.hint ? `<small>${opt.hint}</small>` : ''}
  </label>`;

/* ---------- GET A FREE QUOTE (booking survey) ------------------------- */
export const quote = () => `
${pageHero({
  title: 'Get your free pest control quote',
  text: 'Answer a few quick questions and we will come back with an honest recommendation and a fixed price — usually within a couple of hours during business hours.',
  crumbs: [{ label: 'Get a Free Quote' }],
  wide: true,
  buttons: false
})}

<section class="section">
  <div class="container">
    <div class="wizard" id="quoteWizard">
      <div class="form-card wizard-card">

        <div class="wiz-progress">
          <div class="wiz-bar"><i></i></div>
          <div class="wiz-meta">
            <span>Step <b data-step-now>1</b> of <b data-step-total>5</b> · <span data-step-label></span></span>
            <span>${icon('clock')} Takes about 60 seconds</span>
          </div>
        </div>

        <form novalidate>
          <input type="text" name="_gotcha" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">

          <!-- Step 1 -->
          <section class="wiz-step active" data-label="Property" data-autoadvance>
            <h2>What type of property is it?</h2>
            <p class="lead">This helps us match you with the right technician and treatment.</p>
            <div class="field">
              <div class="choice-grid" data-required-group>
                ${propertyTypes.map(p => tile('radio', 'property_type', p)).join('')}
              </div>
              <span class="err">Please choose a property type.</span>
            </div>
          </section>

          <!-- Step 2 -->
          <section class="wiz-step" data-label="Pest problem">
            <h2>What are you dealing with?</h2>
            <p class="lead">Select everything that applies — you can choose more than one.</p>
            <div class="field">
              <div class="choice-grid" data-required-group>
                ${pestOptions.map(p => tile('checkbox', 'pests', p)).join('')}
              </div>
              <span class="err">Please select at least one pest.</span>
            </div>
            <div class="field">
              <label for="pestDetail">Anything else we should know? <span class="muted">(optional)</span></label>
              <input class="input" type="text" id="pestDetail" name="pest_detail" placeholder="e.g. Cockroaches in the kitchen at night, mostly near the dishwasher">
            </div>
          </section>

          <!-- Step 3 -->
          <section class="wiz-step" data-label="Timing">
            <h2>How soon do you need us?</h2>
            <p class="lead">We keep same day and next day appointments open for urgent jobs.</p>
            <div class="field">
              <div class="choice-grid" data-required-group>
                ${urgencyOptions.map(u => tile('radio', 'urgency', u)).join('')}
              </div>
              <span class="err">Please choose a timeframe.</span>
            </div>
            <div class="field-row">
              <div class="field">
                <label for="propertySize">Property size</label>
                <select class="select" id="propertySize" name="property_size" data-custom>
                  <option value="">Select a size…</option>
                  ${sizeOptions.map(o => `<option value="${o}">${o}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="preferredDate">Preferred date <span class="muted">(optional)</span></label>
                <input class="input" type="date" id="preferredDate" name="preferred_date">
              </div>
            </div>
          </section>

          <!-- Step 4 -->
          <section class="wiz-step" data-label="Location">
            <h2>Where is the property?</h2>
            <p class="lead">We service metropolitan Melbourne — north, east, west, south east, bayside and the Peninsula.</p>
            <div class="field-row">
              <div class="field">
                <label for="suburb">Suburb <span class="req">*</span></label>
                <input class="input" type="text" id="suburb" name="suburb" placeholder="e.g. Reservoir" required>
                <span class="err">Please enter your suburb.</span>
              </div>
              <div class="field">
                <label for="postcode">Postcode</label>
                <input class="input" type="text" id="postcode" name="postcode" inputmode="numeric" maxlength="4" placeholder="3073">
              </div>
            </div>
            <div class="field">
              <label for="address">Street address <span class="muted">(optional — helps us quote accurately)</span></label>
              <input class="input" type="text" id="address" name="address" placeholder="12 Example Street">
            </div>
            <div class="field">
              <label for="notes">Notes for the technician <span class="muted">(optional)</span></label>
              <textarea class="textarea" id="notes" name="notes" placeholder="Access details, pets on site, parking, or anything else we should know."></textarea>
            </div>
          </section>

          <!-- Step 5 -->
          <section class="wiz-step" data-label="Your details">
            <h2>Where should we send your quote?</h2>
            <p class="lead">We will confirm your price and availability — no obligation and no pressure.</p>
            <div class="field-row">
              <div class="field">
                <label for="name">Full name <span class="req">*</span></label>
                <input class="input" type="text" id="name" name="name" autocomplete="name" required>
                <span class="err">Please enter your name.</span>
              </div>
              <div class="field">
                <label for="phone">Phone <span class="req">*</span></label>
                <input class="input" type="tel" id="phone" name="phone" data-type="phone" autocomplete="tel" placeholder="04XX XXX XXX" required>
                <span class="err">Please enter a valid phone number.</span>
              </div>
            </div>
            <div class="field">
              <label for="email">Email <span class="req">*</span></label>
              <input class="input" type="email" id="email" name="email" autocomplete="email" required>
              <span class="err">Please enter a valid email address.</span>
            </div>
            <div class="field">
              <label for="contactTime">Best time to call</label>
              <select class="select" id="contactTime" name="best_time" data-custom>
                <option value="Anytime">Anytime</option>
                <option value="Morning (7am–12pm)">Morning (7am–12pm)</option>
                <option value="Afternoon (12pm–5pm)">Afternoon (12pm–5pm)</option>
                <option value="Evening (5pm–7pm)">Evening (5pm–7pm)</option>
              </select>
            </div>

            <h3 style="margin:28px 0 12px">Your request</h3>
            <ul class="summary-list" id="quoteSummary"></ul>
            <p class="form-note">By submitting this form you agree to be contacted about your enquiry. We never share your details — see our <a href="privacy-policy.html">Privacy Policy</a>.</p>
          </section>

          <div class="wiz-actions">
            <button type="button" class="btn btn-outline" data-wiz-back>Back</button>
            <span class="spacer"></span>
            <button type="button" class="btn btn-primary" data-wiz-next>Continue${icon('arrow')}</button>
            <button type="submit" class="btn btn-primary btn-lg" data-submit>Send my request${icon('check')}</button>
          </div>
        </form>

        <div class="form-success" id="quoteSuccess">
          <div class="success-ico">${icon('check')}</div>
          <h2>Request received — thank you!</h2>
          <p class="lead" style="max-width:52ch;margin:12px auto 22px">We have your details and will be in touch shortly with your quote and the next available appointment. For anything urgent, call us directly.</p>
          <div class="btn-row" style="justify-content:center">
            ${phoneBtn('btn btn-lg btn-call')}
            <a class="btn btn-lg btn-outline" href="index.html">Back to home</a>
          </div>
        </div>
      </div>

      <div class="grid g-3" style="margin-top:34px">
        <div class="card reveal"><span class="svc-ico">${icon('clock')}</span><h3>Fast response</h3><p class="small" style="color:var(--ink-500);margin-top:8px">Most quotes are answered within a couple of hours during business hours, ${site.hoursShort}.</p></div>
        <div class="card reveal" data-delay=".08"><span class="svc-ico">${icon('money')}</span><h3>Fixed pricing</h3><p class="small" style="color:var(--ink-500);margin-top:8px">The price is agreed before we start — no call out surprises and no pressure to add services.</p></div>
        <div class="card reveal" data-delay=".16"><span class="svc-ico">${icon('shield')}</span><h3>Licensed &amp; insured</h3><p class="small" style="color:var(--ink-500);margin-top:8px">${site.licence}, fully insured, with a warranty on eligible treatments.</p></div>
      </div>
    </div>
  </div>
</section>

${ctaBand({ title: 'Prefer to talk it through?', text: 'Call us and describe what you are seeing — we will tell you what is needed and what it costs, right there on the phone.' })}
`;

/* ---------- CONTACT --------------------------------------------------- */
export const contact = () => `
${pageHero({
  title: 'Contact Pest Control Unit',
  text: 'Call, email or send us a message — we answer quickly and we will always give you a straight answer about what needs doing.',
  crumbs: [{ label: 'Contact Us' }],
  buttons: false,
  wide: true
})}

<section class="section">
  <div class="container">
    <div class="grid g-4" style="margin-bottom:52px">
      <a class="card reveal" href="${site.phoneHref}" style="text-decoration:none">
        <span class="svc-ico">${icon('phone')}</span>
        <h3>Call us</h3>
        <p style="color:var(--ink-500);margin-top:8px">${site.phoneDisplay}</p>
      </a>
      <a class="card reveal" data-delay=".06" href="${site.emailHref}" style="text-decoration:none">
        <span class="svc-ico">${icon('mail')}</span>
        <h3>Email us</h3>
        <p style="color:var(--ink-500);margin-top:8px;word-break:break-word">${site.email}</p>
      </a>
      <div class="card reveal" data-delay=".12">
        <span class="svc-ico">${icon('clock')}</span>
        <h3>Opening hours</h3>
        <p style="color:var(--ink-500);margin-top:8px">${site.hours}</p>
      </div>
      <div class="card reveal" data-delay=".18">
        <span class="svc-ico">${icon('pin')}</span>
        <h3>Service area</h3>
        <p style="color:var(--ink-500);margin-top:8px">Metropolitan Melbourne, Victoria</p>
      </div>
    </div>

    <div class="split narrow-media">
      <div class="form-card">
        <span class="eyebrow">Send a message</span>
        <h2 style="font-size:1.6rem;margin-bottom:8px">Tell us what is going on</h2>
        <p class="lead" style="margin-bottom:24px">Fill in the form and we will get back to you shortly. For a full quote, the <a href="quote.html">booking survey</a> gets you a faster, more accurate price.</p>

        <form data-simple-form="contact" data-subject="Website contact form — Pest Control Unit" novalidate>
          <input type="text" name="_gotcha" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
          <div class="field-row">
            <div class="field">
              <label for="cname">Full name <span class="req">*</span></label>
              <input class="input" type="text" id="cname" name="name" autocomplete="name" required>
              <span class="err">Please enter your name.</span>
            </div>
            <div class="field">
              <label for="cphone">Phone <span class="req">*</span></label>
              <input class="input" type="tel" id="cphone" name="phone" data-type="phone" autocomplete="tel" required>
              <span class="err">Please enter a valid phone number.</span>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="cemail">Email <span class="req">*</span></label>
              <input class="input" type="email" id="cemail" name="email" autocomplete="email" required>
              <span class="err">Please enter a valid email address.</span>
            </div>
            <div class="field">
              <label for="csuburb">Suburb <span class="req">*</span></label>
              <input class="input" type="text" id="csuburb" name="suburb" required>
              <span class="err">Please enter your suburb.</span>
            </div>
          </div>
          <div class="field">
            <label for="cservice">Service required</label>
            <select class="select" id="cservice" name="service" data-custom>
              <option value="">Not sure — please advise</option>
              ${services.map(s => `<option value="${s.name.replace(/&/g, '&amp;')}">${s.nav}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="cmessage">Message <span class="req">*</span></label>
            <textarea class="textarea" id="cmessage" name="message" placeholder="Tell us what you are seeing, where, and how long it has been going on." required></textarea>
            <span class="err">Please tell us a little about the problem.</span>
          </div>
          <button class="btn btn-primary btn-lg btn-block" type="submit" data-submit>Send message${icon('arrow')}</button>
          <p class="form-note">We typically reply the same business day. Your details are never shared — see our <a href="privacy-policy.html">Privacy Policy</a>.</p>
        </form>

        <div class="form-success">
          <div class="success-ico">${icon('check')}</div>
          <h2>Message sent</h2>
          <p class="lead" style="margin-top:10px">Thanks for getting in touch — we will reply shortly. If it is urgent, call ${site.phoneDisplay}.</p>
        </div>
      </div>

      <div>
        ${sectionHead({ eyebrow: 'Why call us', title: 'Straight advice, fixed prices' })}
        ${checkList([
          'Licensed Victorian pest control technician',
          'Fully insured for residential and commercial work',
          'Fixed price agreed before any work starts',
          'Same day and next day appointments for urgent jobs',
          'Warranty and free re-service on eligible treatments',
          'Servicing all of metropolitan Melbourne, 6 days a week'
        ])}
        <div class="callout" style="margin-top:28px">
          <span class="co-ico">${icon('chat')}</span>
          <div>
            <h4>Urgent pest problem?</h4>
            <p>Wasp nests, rodents and cockroach infestations are treated as priority jobs. Call ${site.phoneDisplay} and we will get to you as fast as we can.</p>
          </div>
        </div>
        <div class="btn-row mt-32">
          ${phoneBtn('btn btn-lg btn-call')}
          <a class="btn btn-lg btn-outline" href="quote.html">Booking survey${icon('arrow')}</a>
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBand()}
`;

/* ---------- SERVICE AREAS --------------------------------------------- */
export const serviceAreas = () => `
${pageHero({
  title: 'Pest Control Service Areas Across Melbourne',
  text: 'We service metropolitan Melbourne — inner suburbs, north, east, west, south east, bayside and the Mornington Peninsula. If your suburb is not listed, call us and ask.',
  crumbs: [{ label: 'Service Areas' }],
  wide: true,
  extra: factRow([
    { icon: 'pin', value: '6 regions', label: 'Across metro Melbourne' },
    { icon: 'truck', value: 'Mobile service', label: 'We come to you' },
    { icon: 'clock', value: '6 days a week', label: 'Mon to Sat, 7am–7pm' },
    { icon: 'target', value: '90+ suburbs', label: 'Listed below' }
  ])
})}

${trustStrip()}

<section class="section">
  <div class="container">
    ${sectionHead({
      eyebrow: 'Find your suburb',
      title: 'Do we service your area?',
      text: 'Start typing your suburb to check. We cover far more suburbs than we can list here.',
      center: true
    })}
    <div style="max-width:520px;margin:0 auto 44px">
      <div class="field" style="margin:0">
        <input class="input" type="search" id="areaSearch" placeholder="Search your suburb, e.g. Preston" aria-label="Search suburbs">
      </div>
    </div>

    <div class="grid g-3">
      ${regions.map((r, i) => `
        <div class="region-card reveal" data-delay="${(i % 3) * 0.06}">
          <h3>${icon('pin')} ${r.name}</h3>
          <ul>${r.suburbs.map(s => `<li data-suburb="${s}">${s}</li>`).join('')}</ul>
        </div>`).join('')}
    </div>

    <p id="areaEmpty" class="center lead" style="display:none;margin-top:32px">
      We could not find that suburb in the list — but we very likely still cover it.
      Call <a href="${site.phoneHref}">${site.phoneDisplay}</a> and we will confirm straight away.
    </p>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    <div class="split">
      <div>
        ${sectionHead({ eyebrow: 'Local Knowledge', title: 'Melbourne pests, Melbourne conditions' })}
        <p class="lead">Pest pressure is not the same across the city, and treatments should reflect that.</p>
        ${checkList([
          'Older inner suburb terraces and period homes: subfloor moisture, silverfish and rodent access under floorboards',
          'Bushland fringe suburbs: spiders, wasps, possums and higher termite pressure',
          'Coastal and bayside areas: coastal brown ants and heavier spider activity',
          'New estates in the west and south east: disturbed soil, high ant pressure and construction driven rodent movement',
          'Apartment blocks and inner city: German cockroaches travelling between tenancies and shared waste rooms',
          'Areas near waterways, parks and food precincts: consistent year round rodent activity'
        ])}
      </div>
      ${mediaFrame('melbourne.jpg', 'Melbourne regions serviced by Pest Control Unit', {
        title: 'Melbourne wide service',
        text: '6 regions covered, 6 days a week'
      }, 'map')}
    </div>
  </div>
</section>

${ctaBand({ title: 'Book a technician in your suburb', text: 'Call or send the booking survey and we will confirm availability in your area today.' })}
`;

/* ---------- FAQs ------------------------------------------------------- */
export const faqs = () => `
${pageHero({
  title: 'Pest Control FAQs',
  text: 'Everything Melbourne customers ask us about treatments, safety, pricing and what happens on the day.',
  crumbs: [{ label: 'FAQs' }],
  wide: true,
  extra: factRow([
    { icon: 'money', value: 'Pricing', label: 'How quotes work' },
    { icon: 'leaf', value: 'Safety', label: 'Kids, pets and pregnancy' },
    { icon: 'clock', value: 'Timing', label: 'How long it takes' },
    { icon: 'shield', value: 'Warranty', label: 'What is covered' }
  ])
})}

<section class="section">
  <div class="container container-narrow">
    ${sectionHead({ eyebrow: 'General', title: 'Frequently asked questions' })}
    ${faqList(generalFaqs)}
  </div>
</section>

<section class="section section-soft">
  <div class="container container-narrow">
    ${sectionHead({ eyebrow: 'By Service', title: 'Questions about specific pests', text: 'A few of the most common ones — each service page has more.' })}
    ${faqList(services.slice(3, 9).map(s => s.faqs[0]), false)}
    <div class="center" style="margin-top:30px">
      <a class="btn btn-outline" href="pest-control-services.html">Browse all services${icon('arrow')}</a>
    </div>
  </div>
</section>

${ctaBand({ title: 'Still have a question?', text: 'Call us — you will speak to a technician, not a call centre.' })}
`;

/* ---------- REVIEWS ---------------------------------------------------- */
export const reviewsPage = () => `
${pageHero({
  title: reviews.length ? 'Reviews &amp; Testimonials' : 'Why you can trust us before the first review',
  text: reviews.length
    ? 'What Melbourne homeowners, renters and businesses say about working with Pest Control Unit.'
    : 'We are a new business, so we will not show you testimonials we do not have. Here is what we put in writing instead — and how to check us out before you book.',
  crumbs: [{ label: reviews.length ? 'Reviews' : 'Trust &amp; Guarantees' }],
  wide: true,
  extra: factRow([
    { icon: 'award', value: 'Licensed', label: 'Victorian technician' },
    { icon: 'shield', value: 'Insured', label: 'Certificate on request' },
    { icon: 'checkCircle', value: 'Warranty', label: 'Free re-service' },
    { icon: 'money', value: 'Fixed price', label: 'In writing, up front' }
  ])
})}

${reviews.length ? `
<section class="section">
  <div class="container">
    <div class="rating-summary reveal" style="margin-bottom:40px">
      <span class="score">5.0</span>
      <div>
        <div class="stars">${icon('star').repeat(5)}</div>
        <p class="small muted" style="margin-top:6px">Based on ${reviews.length} customer reviews across Melbourne</p>
      </div>
      <a class="btn btn-outline" style="margin-left:auto" href="${site.social.google && site.social.google !== '#' ? site.social.google : 'contact.html'}">Leave us a review${icon('arrow')}</a>
    </div>
    <div class="grid g-3">
      ${reviews.map((r, i) => reviewCard(r, (i % 3) * 0.08)).join('')}
    </div>
  </div>
</section>` : ''}

<section class="section">
  <div class="container">
    ${sectionHead({
      eyebrow: 'Our Guarantees',
      title: 'Six promises we put in writing on every single job',
      text: 'Reviews tell you what happened to someone else. These are what we commit to for you, before any money changes hands.',
      center: true
    })}
    <div class="grid g-3">
      ${guarantees.map((g, i) => `
        <div class="card reveal" data-delay="${(i % 3) * 0.08}">
          <span class="svc-ico">${icon(g.icon)}</span>
          <h3>${g.t}</h3>
          <p style="color:var(--ink-500);margin-top:10px">${g.d}</p>
        </div>`).join('')}
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    <div class="split narrow-media">
      <div>
        ${sectionHead({
          eyebrow: 'Check Us Out',
          title: 'Do not take our word for it — here is how to verify us'
        })}
        <p class="lead">Most pest control websites ask you to trust a wall of five star quotes. We would rather hand you the checklist for vetting any operator, including us.</p>
        ${signCards(verifySteps.map(v => `<strong>${v.t}.</strong> ${v.d}`))}
      </div>
      ${mediaFrame('trust.jpg', 'Licensed and insured pest control in Melbourne', {
        title: 'Ask us for anything',
        text: 'Licence, insurance, product details — all on request'
      }, 'protection')}
    </div>
  </div>
</section>

${firstCustomerOffer.active ? `
<section class="section">
  <div class="container container-narrow">
    <div class="cta-band reveal" style="background:linear-gradient(120deg,#12161a,#1b2126 60%,#0b3a66)">
      <div style="position:relative;z-index:1">
        <span class="eyebrow" style="color:var(--blue-300)">${firstCustomerOffer.eyebrow}</span>
        <h2 style="color:#fff;max-width:24ch">${firstCustomerOffer.title}</h2>
        <p style="color:#cfe0f1;margin-top:14px;max-width:62ch">${firstCustomerOffer.body}</p>
        <ul class="check-list on-dark" style="margin-top:24px">
          ${firstCustomerOffer.points.map(p => `<li>${icon('checkCircle')}<span>${p}</span></li>`).join('')}
        </ul>
        <div class="btn-row" style="margin-top:28px">
          ${phoneBtn('btn btn-lg btn-call')}
          <a class="btn btn-lg btn-ghost" href="quote.html">Get a free quote${icon('arrow')}</a>
        </div>
      </div>
    </div>
  </div>
</section>` : ''}

<section class="section section-soft">
  <div class="container">
    ${sectionHead({ eyebrow: 'What Happens', title: 'Exactly how a job runs, start to finish', center: true })}
    ${stepsBlock([
      { t: 'You call or send the survey', d: 'You describe what you are seeing. We give you an honest recommendation and a fixed price — including telling you if you do not need a treatment at all.' },
      { t: 'We confirm a time window', d: 'A booking confirmation with an arrival window and a short preparation list, so nothing on the day is a surprise.' },
      { t: 'We inspect, then treat', d: 'We walk the property, identify the species, show you what we found, and treat the source rather than the symptom.' },
      { t: 'You get it in writing', d: 'A service report listing what was found, what was used, the warranty period, and what to do next. Then we ask for your honest feedback.' }
    ], ['chat', 'calendar', 'search', 'doc'])}
  </div>
</section>

<section class="section">
  <div class="container container-narrow">
    ${sectionHead({ eyebrow: 'Straight Answers', title: 'The questions people ask a business they have not used before', center: true })}
    ${faqList([
      { q: 'Why should I choose Pest Control Unit over other companies?', a: 'You should book us because our price is fixed in writing before we start, our technicians are licensed and insured, eligible treatments carry a warranty with a free re-service, and we deliver 5-star service across metropolitan Melbourne. Judge us on what we put in writing, how we answer the phone, and our proven customer feedback.' },
      { q: 'How do I know the treatment is safe for my kids and pets?', a: 'Everything we use is APVMA registered and applied at label rates. On the day we tell you what product is going where, and how long to keep children and pets off treated surfaces — usually until it is dry. Tell us in advance about pregnancy, asthma, fish tanks, birds, chickens or edible gardens and we will adjust the plan around them.' },
      { q: 'What if the pests come back?', a: 'If it is a covered pest inside the warranty period stated on your service report, we come back and re-treat at no charge. We will also tell you honestly when something falls outside that — for example a brand new infestation walking in from a neighbouring property or a renovation.' },
      { q: 'Will the price change once you are here?', a: 'No. The quote is fixed for the job as described. If we arrive and the situation is materially different from what was described on the phone, we stop and discuss it with you before doing anything — you decide whether to proceed.' },
      { q: 'Can I see your licence and insurance?', a: 'Yes, and we would rather you asked. Request the licence number and the certificate of currency for our public liability cover before you book, and we will send them through. Any operator who gets cagey about that is telling you something.' },
      { q: 'How quickly can you get here?', a: 'Same day and next day appointments are kept open for urgent jobs like wasp nests, rodents and cockroach infestations. Standard bookings are usually within a few days, including early mornings and Saturdays.' }
    ])}
  </div>
</section>

${ctaBand({
  title: 'Judge us on the job, not on a page of quotes',
  text: 'Call and ask us anything — licence, insurance, products, price. If the answers do not satisfy you, do not book.'
})}
`;

/* ---------- BLOG LIST -------------------------------------------------- */
export const blog = () => `
${pageHero({
  title: 'Pest Control Tips &amp; Advice',
  text: 'Practical guides from a licensed Melbourne technician — what to look for, what actually works, and when it is time to call someone.',
  crumbs: [{ label: 'Blog' }],
  wide: true
})}

${pestBand()}

<section class="section">
  <div class="container">
    <div class="grid g-3">
      ${posts.map((p, i) => postCard(p, (i % 3) * 0.08)).join('')}
    </div>
  </div>
</section>

${ctaBand({ title: 'Rather we just handled it?', text: 'Get a free quote from a licensed Melbourne pest technician — no obligation.' })}
`;

/* ---------- BLOG POST -------------------------------------------------- */
export const blogPost = (p) => `
${pageHero({
  title: p.title,
  text: p.excerpt,
  crumbs: [{ href: 'blog.html', label: 'Blog' }, { label: p.category }],
  wide: true,
  buttons: false
})}

<section class="section">
  <div class="container container-narrow">
    <div class="post-meta" style="margin-bottom:24px">
      <span class="tag">${p.category}</span>
      <span>${p.dateLabel}</span>
      <span>·</span>
      <span>By ${site.name}</span>
    </div>

    <article class="prose">
      ${p.body.map(b => `
        <h2>${b.h}</h2>
        ${b.p ? `<p>${b.p}</p>` : ''}
        ${b.list ? `<ul class="key-points">${b.list.map(li => `<li>${icon('checkCircle')}<span>${li}</span></li>`).join('')}</ul>` : ''}
      `).join('')}

      <blockquote>Need this dealt with rather than done yourself? Call ${site.name} on <a href="${site.phoneHref}">${site.phoneDisplay}</a> for a free, no obligation quote anywhere in metropolitan Melbourne.</blockquote>
    </article>

    <div class="btn-row mt-32">
      ${phoneBtn('btn btn-call')}
      <a class="btn btn-outline" href="quote.html">Get a free quote${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="container">
    ${sectionHead({ eyebrow: 'More reading', title: 'Related pest control tips', center: true })}
    <div class="grid g-3">
      ${posts.filter(x => x.slug !== p.slug).slice(0, 3).map((x, i) => postCard(x, i * 0.08)).join('')}
    </div>
  </div>
</section>

${ctaBand()}
`;

/* ---------- LEGAL ------------------------------------------------------ */
const legalShell = (title, crumb, body) => `
${pageHero({ title, crumbs: [{ label: crumb }], buttons: false, wide: true })}
<section class="section">
  <div class="container container-narrow">
    <article class="prose">
      <p class="muted small">Last updated: <span data-year>2026</span></p>
      ${body}
    </article>
  </div>
</section>
${ctaBand()}
`;

export const privacy = () => legalShell('Privacy Policy', 'Privacy Policy', `
  <p>${site.name} ("we", "us", "our") respects your privacy and is committed to protecting your personal information in accordance with the <em>Privacy Act 1988</em> (Cth) and the Australian Privacy Principles.</p>

  <h2>What information we collect</h2>
  <ul>
    <li>Your name, phone number, email address and the address of the property to be treated</li>
    <li>Details of your pest problem and the service you request</li>
    <li>Information you provide through our booking survey, contact form, phone calls or emails</li>
    <li>Payment information required to process your invoice (we do not store full card details)</li>
    <li>Basic technical data such as browser type and pages visited, where analytics is enabled</li>
  </ul>

  <h2>How we use your information</h2>
  <ul>
    <li>To provide you with a quote and to schedule and carry out pest control services</li>
    <li>To contact you about your booking, appointment times, follow up visits and warranty re-services</li>
    <li>To issue invoices, receipts and service reports</li>
    <li>To meet our record keeping and safety obligations as a licensed pest control operator</li>
    <li>To improve our website and services</li>
  </ul>

  <h2>Disclosure</h2>
  <p>We do not sell, rent or trade your personal information. We may disclose information to third parties who help us operate our business — for example, our booking, email and invoicing providers — and where required or authorised by law. Where you are a tenant and a treatment forms part of a lease requirement, we may provide a copy of your service report or invoice to the property manager or landlord who arranged the service.</p>

  <h2>Data security</h2>
  <p>We take reasonable steps to protect personal information from misuse, loss, unauthorised access, modification or disclosure. Information sent over the internet can never be guaranteed as completely secure, but we use appropriate measures to protect the data we hold.</p>

  <h2>Cookies and analytics</h2>
  <p>Our website may use cookies and analytics tools to understand how visitors use the site. You can disable cookies through your browser settings; some parts of the site may not function as intended if you do.</p>

  <h2>Access and correction</h2>
  <p>You may request access to the personal information we hold about you, or ask us to correct it, by emailing <a href="${site.emailHref}">${site.email}</a>. We will respond within a reasonable period.</p>

  <h2>Complaints</h2>
  <p>If you believe we have breached your privacy, contact us at <a href="${site.emailHref}">${site.email}</a> and we will investigate and respond. If you are not satisfied with our response you may contact the Office of the Australian Information Commissioner at oaic.gov.au.</p>

  <h2>Contact us</h2>
  <p>${site.name}<br>Phone: <a href="${site.phoneHref}">${site.phoneDisplay}</a><br>Email: <a href="${site.emailHref}">${site.email}</a><br>Servicing metropolitan Melbourne, Victoria</p>
`);

export const terms = () => legalShell('Terms &amp; Conditions', 'Terms &amp; Conditions', `
  <p>These terms apply to pest control services provided by ${site.name} and to the use of this website. By booking a service you agree to these terms.</p>

  <h2>Quotes and pricing</h2>
  <p>Quotes are based on the information you provide about the property and the pest problem. If conditions on site differ materially from what was described — for example a larger property, additional pests, restricted access or an infestation more established than reported — we will discuss any variation with you before proceeding. Quotes are valid for 30 days unless stated otherwise.</p>

  <h2>Bookings and cancellations</h2>
  <p>Please give us at least 24 hours notice if you need to cancel or reschedule. Failed appointments where access is not provided may incur a call out fee.</p>

  <h2>Access and preparation</h2>
  <p>You agree to provide safe and clear access to the areas to be treated, and to complete any preparation instructions we supply before the visit. Where preparation has not been completed, the effectiveness of the treatment may be reduced and a re-treatment may be chargeable. A person aged 18 or over must be available to provide access.</p>

  <h2>Safety</h2>
  <p>We use registered products applied in accordance with their label directions. You must tell us before treatment about pregnancy, infants, elderly or immune compromised occupants, allergies, asthma or other respiratory conditions, fish tanks, birds, reptiles, beehives or edible gardens on the property. You agree to observe the re-entry period we give you on the day.</p>

  <h2>Warranty and re-service</h2>
  <p>A warranty period applies to eligible treatments, and is confirmed in writing on your service report. Where covered pest activity returns within the warranty period we will re-service the treated areas at no charge. Warranties do not apply where: preparation or aftercare advice was not followed; treated surfaces were washed, painted or steam cleaned; recommended proofing or structural works were not carried out; new pest pressure is introduced from a neighbouring property, renovation or new item brought onto the premises; or the pest is excluded from warranty for that treatment type. One off treatments, pre-purchase inspections and reports do not carry a warranty unless expressly stated.</p>

  <h2>Termite inspections and reports</h2>
  <p>Timber pest inspections are visual inspections of accessible areas at a point in time. They are not invasive or destructive, and areas that are concealed, inaccessible or obstructed cannot be inspected. An inspection is not a guarantee that termites are not present in inaccessible areas, and it does not constitute a structural or building report.</p>

  <h2>Payment</h2>
  <p>Payment is due on completion unless account terms have been agreed in writing. A tax invoice is issued for every job. Overdue accounts may incur reasonable recovery costs.</p>

  <h2>Liability</h2>
  <p>Our services come with guarantees that cannot be excluded under the Australian Consumer Law. Other than those guarantees, and to the extent permitted by law, our liability is limited to resupplying the service or paying the cost of having it resupplied. We are not liable for pre-existing damage, for damage arising from concealed defects, or for indirect or consequential loss.</p>

  <h2>Website content</h2>
  <p>Information on this website is general in nature and does not replace an on site inspection or professional advice for your specific property. We take care to keep the site accurate but make no warranty that it is complete or current.</p>

  <h2>Contact</h2>
  <p>${site.name}<br>Phone: <a href="${site.phoneHref}">${site.phoneDisplay}</a><br>Email: <a href="${site.emailHref}">${site.email}</a></p>
`);

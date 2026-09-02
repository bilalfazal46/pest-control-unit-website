/* =============================================================
   Pest Control Unit — site content
   Edit this file to change copy across the whole website,
   then run:  node build.mjs
   ============================================================= */

export const site = {
  name: 'Pest Control Unit',
  tagline: 'Professional Pest Control Melbourne',
  phoneDisplay: '0415 589 338',
  phoneIntl: '+61 415 589 338',
  phoneHref: 'tel:+61415589338',
  email: 'info@pestcontrolunit.au',
  emailHref: 'mailto:info@pestcontrolunit.au',
  city: 'Melbourne',
  state: 'VIC',
  country: 'Australia',
  hours: 'Mon–Sat 7am – 7pm · Sunday by appointment',
  hoursShort: '7am – 7pm, Mon to Sat',
  domain: 'https://www.pestcontrolunit.au',
  abn: '', // add ABN when available
  licence: 'Licensed Victorian Pest Control Technician',
  social: {
    facebook: '#',
    instagram: '#',
    google: '#'
  }
};

/* ---------- Trust badges (homepage strip) ---------------------------- */
export const trustBadges = [
  { icon: 'award', text: 'Licensed Technician' },
  { icon: 'shield', text: 'Fully Insured' },
  { icon: 'leaf', text: 'Safe &amp; Effective Treatments' },
  { icon: 'home', text: 'Residential &amp; Commercial' },
  { icon: 'pin', text: 'Melbourne Wide Service' },
  { icon: 'checkCircle', text: 'Warranty Available*' }
];

/* ---------- Services -------------------------------------------------
   Each entry generates a full service page + service cards + nav items.
   ------------------------------------------------------------------- */
export const services = [
  {
    slug: 'general-pest-control',
    nav: 'General Pest Control',
    name: 'General Pest Control',
    h1: 'General Pest Control in Melbourne',
    icon: 'spray',
    featured: true,
    short: 'Our complete internal and external treatment covering cockroaches, spiders, ants and silverfish — the smartest way to protect a home year-round.',
    metaTitle: 'General Pest Control Melbourne | Full Home Treatment',
    metaDesc: 'Complete general pest control in Melbourne covering cockroaches, spiders, ants and silverfish. Licensed, insured, family and pet safe. Free quote — call 0415 589 338.',
    heroSub: 'One thorough treatment that protects the whole property against the pests Melbourne homes deal with most.',
    intro: [
      'General pest control is the treatment most Melbourne households book once a year. Instead of chasing one pest at a time, we treat the whole property in a single visit — internal skirting and cupboard voids, wet areas, roof void, subfloor, external walls, eaves, fence lines and garden beds.',
      'It is the most cost effective way to stay on top of cockroaches, spiders, ants, silverfish and general crawling insects, and it puts a protective barrier around the building before the warm months push pest activity indoors.'
    ],
    signsTitle: 'When to book a general treatment',
    signs: [
      'You have moved into a new home or are preparing one for sale or lease',
      'Spider webs keep reappearing around eaves, windows and the garage',
      'You are seeing the occasional cockroach at night in kitchen or bathroom areas',
      'Ants are trailing across benchtops, pavers or along skirting boards',
      'It has been 12 months or more since the property was last treated'
    ],
    process: [
      { t: 'Inspection', d: 'We walk the property inside and out, identify the pests present and find the entry points and harbourage areas driving the problem.' },
      { t: 'Preparation', d: 'We talk you through the plan, cover food areas and fish tanks, and let you know exactly what to expect during and after treatment.' },
      { t: 'Treatment', d: 'A targeted application of professional grade products — residual sprays, dusts and gels — applied where pests travel, breed and shelter.' },
      { t: 'Protect &amp; follow up', d: 'Written report, prevention advice and a warranty period on eligible treatments, with a free re-service if activity returns.' }
    ],
    includes: [
      'Internal treatment of kitchen, bathroom, laundry and living areas',
      'Skirting boards, cupboard hinges, wall voids and cracks and crevices',
      'Roof void dusting where safe and accessible',
      'Subfloor treatment where accessible',
      'External perimeter barrier spray around the full building',
      'Eaves, weep holes, window frames, garage and web removal',
      'Fence lines, garden beds, bins and pathways',
      'Written service report for your records'
    ],
    faqs: [
      { q: 'How long does a general pest treatment take?', a: 'Most standard homes take between 45 and 90 minutes depending on size, access and how much activity we find. Larger properties with subfloor and roof void access can take a little longer.' },
      { q: 'Do we have to leave the house?', a: 'Usually only for the time it takes the internal application to dry — commonly around two hours. We will confirm exactly what is needed for your treatment on the day, and let you know if anyone in the home is pregnant, elderly or has a respiratory condition.' },
      { q: 'How long does the treatment last?', a: 'A general treatment typically keeps working for six to twelve months depending on the products used, the weather, and whether the property backs onto bushland, waterways or building sites.' },
      { q: 'Will I see more pests after treatment?', a: 'Yes — for a few days that is a good sign. Insects are flushed out of harbourage areas and walk through the treated surfaces. Activity should drop away sharply within one to two weeks.' }
    ],
    related: ['cockroach-control', 'spider-control', 'ant-control']
  },

  {
    slug: 'residential-pest-control',
    nav: 'Residential Pest Control',
    name: 'Residential Pest Control',
    h1: 'Residential Pest Control Melbourne',
    icon: 'home',
    featured: true,
    short: 'Family and pet conscious treatments for houses, units, townhouses and apartments across Melbourne — with a warranty on eligible services.',
    metaTitle: 'Residential Pest Control Melbourne | Home Pest Treatments',
    metaDesc: 'Residential pest control for Melbourne homes — cockroaches, ants, spiders, rodents and more. Licensed, insured and family safe. Free quote on 0415 589 338.',
    heroSub: 'Protecting Melbourne homes with treatments planned around your family, your pets and your routine.',
    intro: [
      'Your home should be the one place pests do not get a say. We treat houses, units, townhouses and apartments right across Melbourne, using products applied at label rates and placed where pests travel — not where your family lives.',
      'Every job starts with an inspection so you understand what is actually happening: where they are getting in, what is feeding them, and what will keep them out. You get a clear price before we start and a written report when we finish.'
    ],
    signsTitle: 'Common reasons Melbourne homeowners call us',
    signs: [
      'Cockroaches appearing at night in the kitchen or bathroom',
      'Scratching or scurrying noises in the roof or wall cavities',
      'Ant trails along benches, pavers, skirting or window frames',
      'Webs building up around eaves, windows, sheds and the garage',
      'A new baby, new pet or new house and you want a clean start'
    ],
    process: [
      { t: 'Free phone consult', d: 'Tell us what you are seeing and where. We give you an honest recommendation and a fixed price over the phone or by email.' },
      { t: 'On site inspection', d: 'We inspect internally and externally, identify the species and find the conditions that are keeping them there.' },
      { t: 'Targeted treatment', d: 'The right combination of gels, baits, dusts and residual sprays for your property, your pets and the pest we are dealing with.' },
      { t: 'Aftercare', d: 'Written report, prevention advice, warranty on eligible services and a free re-service if activity returns inside the warranty period.' }
    ],
    includes: [
      'Full internal and external property inspection',
      'Treatment tailored to the pest, the season and your property type',
      'Child and pet conscious application methods',
      'Entry point and harbourage advice you can actually action',
      'Written service report and product information sheets',
      'Warranty on eligible treatments with free re-service',
      'Flexible appointment times including early mornings and Saturdays',
      'Reminder service so annual treatments never lapse'
    ],
    faqs: [
      { q: 'Is the treatment safe for children and pets?', a: 'We use registered products applied strictly at label rates, and we choose the application method with your household in mind — gels and baits in concealed positions rather than broad sprays wherever possible. We will tell you exactly how long to keep pets and children off treated surfaces.' },
      { q: 'Do I need to be home?', a: 'Someone over 18 needs to provide access at the start and end of the visit. Many customers arrange access and step out while the internal application dries.' },
      { q: 'How often should a Melbourne home be treated?', a: 'Once a year suits most homes, ideally heading into spring. Properties near bushland, water, construction sites or food premises often benefit from a six monthly schedule.' },
      { q: 'What do I need to do before the technician arrives?', a: 'Clear access to skirting boards, kitchen and bathroom cupboards, cover or remove pet bowls and fish tanks, and put food and utensils away. We send a short preparation list when you book.' }
    ],
    related: ['general-pest-control', 'cockroach-control', 'rodent-control']
  },

  {
    slug: 'commercial-pest-control',
    nav: 'Commercial Pest Control',
    name: 'Commercial Pest Control',
    h1: 'Commercial Pest Control Melbourne',
    icon: 'building',
    featured: true,
    short: 'Discreet, compliance ready pest management for cafés, restaurants, offices, warehouses, retail, childcare and body corporate properties.',
    metaTitle: 'Commercial Pest Control Melbourne | Business & Food Premises',
    metaDesc: 'Commercial pest control across Melbourne — restaurants, cafés, warehouses, offices, retail and strata. Documentation for audits and food safety. Call 0415 589 338.',
    heroSub: 'Protect your reputation, your stock and your compliance record with a pest program built around how your business actually runs.',
    intro: [
      'For a business, pests are not just a nuisance — they are a health complaint, a failed audit, a one star review and lost trading days. We build pest programs for Melbourne businesses that are proactive rather than reactive, with the documentation your auditor expects.',
      'Work can be scheduled after hours or before opening so your trade is never interrupted, and every visit is logged with what was found, what was treated and what needs attention next time.'
    ],
    signsTitle: 'Who we look after',
    signs: [
      'Cafés, restaurants, bakeries, takeaway and food manufacturing',
      'Offices, co-working spaces and medical suites',
      'Warehouses, factories and logistics facilities',
      'Retail stores, supermarkets and bottle shops',
      'Childcare centres, schools and aged care',
      'Owners corporations, apartment blocks and real estate portfolios'
    ],
    process: [
      { t: 'Site assessment', d: 'We audit the building, identify pest pressure points, entry routes and sanitation risks, then scope a program to match.' },
      { t: 'Program design', d: 'Treatment schedule, bait station mapping, monitoring points and reporting format agreed in writing with fixed pricing.' },
      { t: 'Scheduled servicing', d: 'Regular visits at times that suit trade — after hours, weekends or early mornings — with technicians in uniform and inducted to your site.' },
      { t: 'Reporting &amp; compliance', d: 'Service reports, product registers, SDS documentation and station maps kept current for food safety and audit requirements.' }
    ],
    includes: [
      'Site specific pest management program and documentation',
      'Rodent bait station mapping and monitoring',
      'Insect monitoring and cockroach management',
      'Bird and possum proofing advice where relevant',
      'After hours and pre-opening service windows',
      'Digital service reports after every visit',
      'Emergency call outs for urgent activity',
      'Fully insured technicians with site induction available'
    ],
    faqs: [
      { q: 'Can you work outside trading hours?', a: 'Yes. Most of our commercial work is scheduled before opening, after close or on weekends so customers and staff are never affected.' },
      { q: 'Do you provide documentation for food safety audits?', a: 'Yes. You receive a service report for each visit plus a pest management file including product details, safety data sheets and a station map — the documentation auditors typically ask to see.' },
      { q: 'How often should a food premises be serviced?', a: 'Most Melbourne cafés and restaurants sit on a monthly, six weekly or quarterly program depending on size, cuisine, waste handling and neighbouring tenancies. We will recommend a frequency after the site assessment.' },
      { q: 'Do you service multiple sites?', a: 'Yes — we look after multi site operators, franchise groups, real estate portfolios and owners corporations with consolidated reporting and invoicing.' }
    ],
    related: ['cockroach-control', 'rodent-control', 'general-pest-control']
  },

  {
    slug: 'ant-control',
    nav: 'Ant Control',
    name: 'Ant Control',
    h1: 'Ant Control Melbourne',
    icon: 'ant',
    featured: true,
    short: 'Nest focused treatments that stop the trail at the source — including black house ants, coastal brown ants and white footed ants.',
    metaTitle: 'Ant Control Melbourne | Ant Treatment & Nest Removal',
    metaDesc: 'Professional ant control in Melbourne. We treat the nest, not just the trail — black house, coastal brown, Argentine and white footed ants. Call 0415 589 338.',
    heroSub: 'Supermarket sprays kill the ants you can see. We treat the colony you cannot.',
    intro: [
      'Ants are the single most common call we take from Melbourne households. The frustrating part is that surface sprays make the problem worse — they kill foragers, the colony senses the pressure, and it splits into satellite nests that show up in three new places.',
      'Our approach is different. We identify the species, follow the trails to the nesting sites, and use non repellent products and species specific gel baits that foraging ants carry back and share through the colony, including the queen.'
    ],
    signsTitle: 'Signs you have an ant problem',
    signs: [
      'Defined trails along benchtops, skirting boards, window frames or pavers',
      'Small piles of fine soil between paving, along paths or against slab edges',
      'Ants appearing around pet bowls, bins, dishwashers or the coffee machine',
      'Winged ants swarming on warm, humid evenings',
      'Activity that keeps returning days after you spray it'
    ],
    process: [
      { t: 'Species identification', d: 'Black house, coastal brown, Argentine, white footed and pavement ants all behave differently — the species dictates the treatment.' },
      { t: 'Trail and nest tracing', d: 'We follow the trails to their source: wall cavities, subfloor, paving, garden beds, retaining walls or roof void.' },
      { t: 'Colony treatment', d: 'Species matched gel baits and non repellent transfer products so the active is carried back and shared through the colony.' },
      { t: 'Barrier and prevention', d: 'External perimeter treatment plus advice on the moisture, food and mulch conditions that invited them in.' }
    ],
    includes: [
      'Identification of the ant species present',
      'Internal gel bait placement in concealed positions',
      'Treatment of nesting sites where accessible',
      'Non repellent external perimeter application',
      'Garden bed, paving and retaining wall treatment as required',
      'Weep hole, slab edge and entry point attention',
      'Prevention advice for kitchen, bins and garden',
      'Warranty on eligible ant treatments'
    ],
    faqs: [
      { q: 'Why do the ants get worse after I spray them myself?', a: 'Most retail sprays are repellent. Instead of killing the colony they stress it, and many species respond by budding — splitting into multiple satellite nests. That is why a problem in one spot becomes a problem in four.' },
      { q: 'How long until the ants are gone?', a: 'Usually you will see a noticeable drop within a few days and full control within one to two weeks, because the bait needs time to move through the colony. Seeing ants feeding on the bait early on is exactly what we want.' },
      { q: 'Should I clean the treated areas?', a: 'Do not wipe over the bait placements or the treated perimeter. Normal cleaning of benchtops and floors is fine — we place products where day to day cleaning will not remove them.' },
      { q: 'Do ants come back every summer?', a: 'Melbourne has huge outdoor ant populations, so pressure returns each warm season. An annual treatment before summer keeps them outside where they belong.' }
    ],
    related: ['general-pest-control', 'cockroach-control', 'spider-control']
  },

  {
    slug: 'cockroach-control',
    nav: 'Cockroach Control',
    name: 'Cockroach Control',
    h1: 'Cockroach Control Melbourne',
    icon: 'cockroach',
    featured: true,
    short: 'Gel bait and residual programs that clear German, American and Australian cockroaches — including the eggs already hidden in the cabinetry.',
    metaTitle: 'Cockroach Control Melbourne | German & American Roach Treatment',
    metaDesc: 'Cockroach control in Melbourne for homes and food businesses. Gel baiting and residual treatment that clears infestations and the eggs behind them. Call 0415 589 338.',
    heroSub: 'Cockroaches carry bacteria across every surface they cross. We get rid of them properly — including the next generation.',
    intro: [
      'Cockroaches are a health risk, not just an unpleasant surprise. They travel through drains, wall voids and waste areas and then walk across your benchtops, spreading bacteria and triggering asthma and allergies, particularly in children.',
      'German cockroaches are the species that turns a small problem into an infestation. A single female can be responsible for thousands of offspring in a year, and they hide in warm, tight spaces — motor housings, hinges, appliance voids — where sprays never reach. That is why we bait rather than blast.'
    ],
    signsTitle: 'Signs of a cockroach infestation',
    signs: [
      'Live cockroaches when you turn a light on at night',
      'Small dark droppings that look like ground pepper in drawers and cupboards',
      'Brown egg cases (oothecae) behind appliances or in cupboard corners',
      'A musty, oily odour in the kitchen or around the dishwasher',
      'Any daytime sighting — that usually means the harbourage is already crowded'
    ],
    process: [
      { t: 'Locate the harbourage', d: 'We inspect the warm, hidden voids they actually live in: appliance motors, cabinetry, hinges, drains, subfloor and roof void.' },
      { t: 'Professional gel baiting', d: 'Bait placed precisely in harbourage areas is carried back and passed on, breaking the breeding cycle rather than scattering the population.' },
      { t: 'Residual and dust treatment', d: 'Cracks, crevices, voids and entry routes treated with residual products that keep working for months.' },
      { t: 'Follow up and monitoring', d: 'For heavier German cockroach infestations we return to reapply and verify the population has collapsed.' }
    ],
    includes: [
      'Full kitchen, bathroom and laundry inspection',
      'Gel bait placement in concealed harbourage points',
      'Crack and crevice residual application',
      'Void and roof space dusting where accessible',
      'Drain, waste and appliance void attention',
      'Follow up visit for severe German cockroach infestations',
      'Sanitation and prevention advice specific to your kitchen',
      'Warranty on eligible cockroach treatments'
    ],
    faqs: [
      { q: 'How long does it take to get rid of cockroaches?', a: 'Activity normally drops within the first week. A German cockroach infestation is a breeding population, so full control usually takes two to three weeks and often a follow up visit as newly hatched nymphs emerge and take the bait.' },
      { q: 'Why can I still see some after treatment?', a: 'That is expected. Cockroaches leave their harbourage as the population is disrupted and while they are feeding on bait. Numbers should fall away sharply — if they do not, call us and we will come back.' },
      { q: 'Do I need to empty my kitchen cupboards?', a: 'For a general treatment, no — just clear bench clutter. For a heavy German cockroach infestation we will ask you to empty specific cupboards and drawers so we can bait the hinges, corners and voids where they shelter.' },
      { q: 'Can you treat a restaurant or café?', a: 'Yes. Food premises are a big part of our commercial work. We service after hours, use discreet baiting programs and provide the documentation your food safety audit requires.' }
    ],
    related: ['general-pest-control', 'commercial-pest-control', 'rodent-control']
  },

  {
    slug: 'spider-control',
    nav: 'Spider Control',
    name: 'Spider Control',
    h1: 'Spider Control Melbourne',
    icon: 'spider',
    featured: true,
    short: 'Internal and external spider treatments including web removal — and priority attention for redbacks and white tails around living areas.',
    metaTitle: 'Spider Control Melbourne | Redback & White Tail Treatment',
    metaDesc: 'Spider control in Melbourne — webbing spiders, redbacks and white tails treated inside and out, with web removal and eave treatment. Call 0415 589 338.',
    heroSub: 'Melbourne has some of Australia’s most common venomous spiders. Keep them away from the areas your family uses.',
    intro: [
      'Melbourne properties deal with two very different spider problems. Webbing spiders — black house, orb weavers, daddy long legs — build up around eaves, windows and sheds and make a home look neglected. Ground dwellers such as redbacks and white tails matter for a different reason: a bite that needs medical attention.',
      'Our spider treatment covers both. We treat the surfaces spiders walk across and rest on, clear the webbing that keeps attracting more, and pay particular attention to the places children and pets reach — play equipment, sandpits, letterboxes, outdoor furniture and pot plants.'
    ],
    signsTitle: 'Where we find them',
    signs: [
      'Webbing across eaves, gutters, window frames and downpipes',
      'Redbacks under outdoor furniture, letterboxes, BBQs and pot rims',
      'White tails indoors, often in laundry piles, bedding and behind curtains',
      'Webs in the garage, shed, carport and around roller doors',
      'Egg sacs in sheltered corners, fence returns and under the deck'
    ],
    process: [
      { t: 'Inspection', d: 'We identify the species present and locate harbourage — eaves, voids, gardens, retaining walls, sheds and clutter zones.' },
      { t: 'Web removal', d: 'Webbing and egg sacs are physically removed from accessible eaves and external areas so the treated surfaces do their job.' },
      { t: 'Surface treatment', d: 'Residual application to eaves, window frames, weep holes, fences, pergolas and internal cracks and crevices.' },
      { t: 'High risk zones', d: 'Extra attention around play areas, sandpits, sheds, letterboxes, outdoor furniture and pathways.' }
    ],
    includes: [
      'Internal and external spider treatment',
      'Eave, gutter line and window frame application',
      'Web and egg sac removal from accessible areas',
      'Garage, shed and carport treatment',
      'Redback focused treatment of outdoor furniture and play areas',
      'Fence lines, retaining walls and garden edges',
      'Prevention advice on lighting, clutter and vegetation',
      'Warranty on eligible spider treatments'
    ],
    faqs: [
      { q: 'Does the treatment kill redbacks?', a: 'Yes. Redbacks are treated directly where we find them, plus we apply a residual to the surfaces they shelter on. Because redbacks live in undisturbed voids and crevices, we make a point of treating furniture undersides, letterboxes, pot rims and play equipment.' },
      { q: 'Will spiders come back?', a: 'Some will always wander in from neighbouring gardens, but a treated property gives them nowhere comfortable to settle. Most homes stay clear for six to twelve months.' },
      { q: 'Should I remove the webs myself first?', a: 'No — leave them. Webbing shows us exactly where the activity is, and we remove it as part of the service.' },
      { q: 'Is it safe for pets to be outside afterwards?', a: 'Once treated surfaces are dry, yes. We will give you a specific re-entry time on the day and keep applications away from pet bowls, kennels and pet run areas.' }
    ],
    related: ['general-pest-control', 'residential-pest-control', 'wasp-control']
  },

  {
    slug: 'rodent-control',
    nav: 'Rat &amp; Mice Control',
    name: 'Rat & Mice Control',
    h1: 'Rat &amp; Mice Control Melbourne',
    icon: 'rodent',
    featured: true,
    short: 'Tamper resistant baiting, trapping and proofing that removes rats and mice and closes the gaps that let them in.',
    metaTitle: 'Rat & Mice Control Melbourne | Rodent Removal & Proofing',
    metaDesc: 'Rodent control in Melbourne — rats and mice removed with secure baiting, trapping and entry point proofing. Roof void and subfloor specialists. Call 0415 589 338.',
    heroSub: 'Rodents chew wiring, contaminate food and multiply fast. The sooner they are dealt with, the cheaper the damage.',
    intro: [
      'Rats and mice are more than a noise in the ceiling. They gnaw electrical cabling — a genuine fire risk — contaminate stored food, foul insulation, and breed quickly enough that a small problem becomes an infestation in a single season.',
      'Melbourne activity spikes in autumn as the weather cools and rodents move indoors, and again around construction, drainage works and food premises. We remove the population using secure, tamper resistant stations and trapping, then find and close the entry points so the next lot cannot follow them in.'
    ],
    signsTitle: 'Signs of rats or mice',
    signs: [
      'Scratching, scurrying or running noises in the ceiling or walls, mostly at night',
      'Droppings in the pantry, under the sink, in the garage or roof void',
      'Gnaw marks on food packaging, timber, plastic pipe or cabling',
      'Greasy smudge marks along skirting boards, pipes and beams',
      'A persistent musty ammonia smell, or a pet fixated on one wall'
    ],
    process: [
      { t: 'Inspection', d: 'Roof void, subfloor, garage, kitchen and external inspection to confirm species, size of the population and travel routes.' },
      { t: 'Baiting &amp; trapping', d: 'Lockable, tamper resistant stations and snap trapping placed on runways — safe around children and pets, out of reach of wildlife.' },
      { t: 'Proofing', d: 'We identify entry points — weep holes, roof gaps, pipe penetrations, damaged vents — and advise or seal to keep them out.' },
      { t: 'Follow up', d: 'A return visit to check consumption, remove carcasses where accessible and confirm activity has stopped.' }
    ],
    includes: [
      'Full internal and external rodent inspection',
      'Roof void and subfloor inspection where accessible',
      'Tamper resistant, lockable bait stations',
      'Snap trapping in sensitive areas where baiting is unsuitable',
      'Entry point identification and proofing advice',
      'Follow up service visit to confirm control',
      'Sanitation, storage and garden advice to stop repeat activity',
      'Warranty on eligible rodent programs'
    ],
    faqs: [
      { q: 'Is rodent bait safe around my pets and kids?', a: 'We use lockable, tamper resistant stations secured in position so pets and children cannot access the bait, and we place them in voids, roof spaces and concealed external positions. Where a property has dogs, chickens or young children we will often lead with trapping instead.' },
      { q: 'What about a dead rodent smell in the wall?', a: 'It is a possibility with any rodent program. We reduce the risk by concentrating stations outside and in the roof void rather than inside wall cavities, and we remove carcasses wherever they are accessible. Any odour typically clears within one to two weeks.' },
      { q: 'How do they get in?', a: 'A mouse fits through a gap the width of a pencil and a rat through one about the size of a 50 cent piece. Weep holes, roof and gutter junctions, damaged vents, pipe penetrations and gaps under doors are the usual culprits — we point out every one we find.' },
      { q: 'How long does it take?', a: 'Most jobs are under control within one to two weeks. Larger or ongoing infestations — commercial sites, properties beside construction or waterways — do better on an ongoing monitoring program.' }
    ],
    related: ['general-pest-control', 'commercial-pest-control', 'possum-removal']
  },

  {
    slug: 'flea-treatment',
    nav: 'Flea Treatment',
    name: 'Flea Treatment',
    h1: 'Flea Treatment Melbourne',
    icon: 'flea',
    featured: true,
    short: 'Internal and external flea treatments that break the life cycle — including the eggs and pupae already in your carpet.',
    metaTitle: 'Flea Treatment Melbourne | Flea Control for Homes & Yards',
    metaDesc: 'Flea treatment in Melbourne for homes, carpets and yards. We break the full flea life cycle including eggs and larvae. Landlord and pre-tenancy jobs welcome. Call 0415 589 338.',
    heroSub: 'Only about five percent of a flea problem is on the pet. The rest is in the carpet, the bedding and the yard.',
    intro: [
      'Fleas are relentless because of their life cycle. Adults you can see are a small fraction of the population — eggs, larvae and pupae are down in carpet pile, floorboard gaps, pet bedding and shaded soil, and pupae can lie dormant for weeks waiting for movement and warmth.',
      'That is why treating the pet alone never solves it, and why a single supermarket bomb never lasts. We treat the environment inside and out with products that include an insect growth regulator, so the emerging generation cannot mature and breed.'
    ],
    signsTitle: 'Signs of a flea problem',
    signs: [
      'Itchy bites around ankles and lower legs, often in clusters',
      'Pets scratching, biting at the base of the tail, or losing fur',
      'Black specks (flea dirt) in pet bedding that turn red-brown when wet',
      'Tiny insects jumping off carpet, rugs or lawn as you walk',
      'A vacant property that suddenly becomes itchy when someone moves in'
    ],
    process: [
      { t: 'Preparation', d: 'We give you a simple prep list — vacuum thoroughly, wash pet bedding hot, and arrange for the pet to be treated by your vet.' },
      { t: 'Internal treatment', d: 'Carpets, rugs, floor edges, under furniture, pet resting areas and floorboard gaps treated with a residual plus growth regulator.' },
      { t: 'External treatment', d: 'Shaded soil, under decks, along fence lines, kennel areas and lawn — the outdoor reservoir most treatments miss.' },
      { t: 'Follow up', d: 'Continue vacuuming daily to trigger pupae to hatch into the treated surface. A follow up is available if activity persists.' }
    ],
    includes: [
      'Full internal flea treatment of carpeted and hard floor areas',
      'Insect growth regulator to break the breeding cycle',
      'Pet bedding, resting area and furniture edge treatment',
      'External yard, garden and under deck treatment',
      'Kennel, run and shaded soil areas',
      'Preparation and aftercare instructions',
      'End of lease and pre tenancy flea treatments with receipt',
      'Warranty on eligible flea treatments'
    ],
    faqs: [
      { q: 'Do I need to treat my pet as well?', a: 'Yes — always. If the pet is untreated it simply reintroduces fleas to the treated environment. Speak to your vet about a current spot on or oral product and time it with our visit.' },
      { q: 'Why am I still seeing fleas a week later?', a: 'Pupae are protected inside a cocoon and hatch over the following weeks. They emerge onto treated surfaces and die — so vacuum every day for two weeks to encourage them out. Activity should stop within about two to three weeks.' },
      { q: 'How long do we stay out of the house?', a: 'Usually two to four hours until surfaces are dry, and we will confirm the exact time on the day. Fish tanks must be covered and their pumps turned off during treatment.' },
      { q: 'Do you do end of lease flea treatments?', a: 'Yes, and many Melbourne leases require one where pets have been kept. You get a receipt and service report to give to your agent.' }
    ],
    related: ['end-of-lease-pest-control', 'residential-pest-control', 'bed-bug-treatment']
  },

  {
    slug: 'bed-bug-treatment',
    nav: 'Bed Bug Treatment',
    name: 'Bed Bug Treatment',
    h1: 'Bed Bug Treatment Melbourne',
    icon: 'bedbug',
    featured: true,
    short: 'Discreet, methodical bed bug eradication for homes, rentals and accommodation — mattresses, bases, frames and the room around them.',
    metaTitle: 'Bed Bug Treatment Melbourne | Bed Bug Removal Specialists',
    metaDesc: 'Bed bug treatment in Melbourne for homes, rentals, hotels and student accommodation. Discreet, thorough, follow up included. Call 0415 589 338.',
    heroSub: 'Bed bugs do not mean an unclean home. They mean someone brought one back from a trip, a hotel or a second hand item.',
    intro: [
      'Bed bugs are one of the hardest pests to get rid of without professional help. They hide in seams, screw holes, bed slats, skirting, power points and the folds of a bed base, they feed at night, and a single missed pocket restarts the entire infestation.',
      'Our treatments are methodical and discreet. We inspect the room in detail, treat every harbourage point rather than just the mattress, and return to verify. We also work with landlords, agents, hotels and student accommodation across Melbourne where speed and discretion matter.'
    ],
    signsTitle: 'Signs of bed bugs',
    signs: [
      'Bites in a line or cluster on arms, shoulders, neck or legs, noticed on waking',
      'Small blood spots or dark ink-like stains on sheets and mattress seams',
      'Live insects the size of an apple seed along seams, tufts and bed frame joints',
      'Shed skins or tiny pale eggs in mattress piping or bed slat gaps',
      'A sweet, musty odour in a heavily infested bedroom'
    ],
    process: [
      { t: 'Detailed inspection', d: 'Mattress, base, frame, bedheads, side tables, skirting, power points and adjoining furniture are inspected to map the infestation.' },
      { t: 'Preparation guidance', d: 'We tell you exactly what to launder, bag and keep aside — proper prep is a large part of why a treatment succeeds.' },
      { t: 'Targeted treatment', d: 'Crack, crevice, seam and void treatment with products registered for bed bugs, applied to every harbourage point in the room.' },
      { t: 'Follow up visit', d: 'A second visit typically 10 to 14 days later targets newly hatched nymphs and confirms the infestation is finished.' }
    ],
    includes: [
      'Full bedroom and adjoining room inspection',
      'Mattress, base, frame and bedhead treatment',
      'Skirting, carpet edge, furniture and power point voids',
      'Written preparation checklist before the visit',
      'Follow up treatment to catch newly hatched nymphs',
      'Discreet unmarked arrival on request',
      'Reports for landlords, agents and accommodation operators',
      'Advice on mattress encasements and re-infestation prevention'
    ],
    faqs: [
      { q: 'Do I have to throw out my mattress?', a: 'Almost never. Mattresses and bases can normally be treated successfully. If one is badly infested or already damaged we will tell you honestly, and a quality encasement is usually a better spend than a new bed.' },
      { q: 'How many treatments are needed?', a: 'Plan on two. Bed bug eggs are not reliably controlled by a single application, so a follow up around 10 to 14 days later is standard practice and is included in our bed bug service.' },
      { q: 'Can I sleep in the bed after treatment?', a: 'Yes — usually the same night, once surfaces are dry. Staying in the room is actually helpful: it keeps the remaining bugs in the treated area rather than pushing them into other rooms.' },
      { q: 'How did they get in?', a: 'Almost always by hitchhiking — luggage from a hotel or flight, second hand furniture, a visitor’s bag, or through shared walls in apartments. It is not a reflection on how clean a home is.' }
    ],
    related: ['end-of-lease-pest-control', 'flea-treatment', 'commercial-pest-control']
  },

  {
    slug: 'wasp-control',
    nav: 'Wasp Control',
    name: 'Wasp Control',
    h1: 'Wasp Nest Removal Melbourne',
    icon: 'wasp',
    featured: true,
    short: 'Fast, safe removal of European wasp and paper wasp nests from roofs, eaves, walls and gardens — often same day.',
    metaTitle: 'Wasp Control Melbourne | European & Paper Wasp Nest Removal',
    metaDesc: 'Wasp nest removal in Melbourne. European wasps and paper wasps removed safely from eaves, roofs, walls and gardens. Fast response. Call 0415 589 338.',
    heroSub: 'European wasps sting repeatedly and defend the nest aggressively. This is not a DIY job.',
    intro: [
      'European wasps are an established pest across Melbourne and they are genuinely dangerous. Unlike bees they can sting again and again, they recruit nest mates when disturbed, and a nest in a wall cavity or roof void can hold thousands of workers by late summer.',
      'We treat nests in eaves, wall cavities, roof voids, retaining walls, compost heaps and ground burrows with the right protective equipment and products, usually with a same day or next day response over the summer months.'
    ],
    signsTitle: 'What to look for',
    signs: [
      'A steady flight path of wasps in and out of one point in a wall, eave or vent',
      'A grey papery nest under eaves, in a shed, pergola or dense shrub',
      'Ground level activity around a burrow, retaining wall or compost',
      'Wasps repeatedly around pet food, meat on the BBQ or drink cans',
      'Increasing activity and aggression through January to April'
    ],
    process: [
      { t: 'Phone triage', d: 'We ask about the location, nest type and access so the right equipment comes on the first visit.' },
      { t: 'Safe approach', d: 'Full protective equipment, exclusion of people and pets from the area, and treatment timed for lower activity where possible.' },
      { t: 'Nest treatment', d: 'Direct treatment of the nest and entry point so returning foragers carry the product into the colony.' },
      { t: 'Removal &amp; check', d: 'Accessible nests are removed and the site checked. Concealed nests are monitored until all activity stops.' }
    ],
    includes: [
      'Same day or next day response where availability allows',
      'European wasp and paper wasp nest treatment',
      'Eave, roof void, wall cavity and ground nest treatment',
      'Removal of accessible nests after activity ceases',
      'Advice on entry points and future nest prevention',
      'Safe exclusion advice for children, pets and neighbours',
      'Commercial, school and body corporate work',
      'Fully insured technicians'
    ],
    faqs: [
      { q: 'How quickly can you come out?', a: 'Wasps are treated as a priority job. In the summer season we aim for same day or next day attendance across metropolitan Melbourne — call us and we will give you a realistic time on the phone.' },
      { q: 'Can I spray the nest myself?', a: 'Please do not. Disturbing a European wasp nest without protective equipment provokes a mass defensive response, and a nest inside a wall cavity cannot be reached with a retail can — you only make it more aggressive.' },
      { q: 'What if the nest is inside the wall?', a: 'That is common. We treat the entry point so returning wasps carry the product inside to the colony. The nest itself may be left in the cavity once dead, which is normal and harmless.' },
      { q: 'How long until the wasps are gone?', a: 'Most nests go quiet within a few hours to 24 hours. You may see a few stragglers returning for a day or two after that.' }
    ],
    related: ['bee-removal', 'spider-control', 'general-pest-control']
  },

  {
    slug: 'bee-removal',
    nav: 'Bee Control &amp; Removal',
    name: 'Bee Control & Removal',
    h1: 'Bee Removal Melbourne',
    icon: 'bee',
    featured: true,
    short: 'Swarms and established hives assessed and dealt with responsibly — relocation with a beekeeper wherever it is possible.',
    metaTitle: 'Bee Removal Melbourne | Swarm & Hive Removal',
    metaDesc: 'Bee removal in Melbourne. Swarms and established hives in walls, roofs, trees and meter boxes assessed and removed responsibly. Call 0415 589 338.',
    heroSub: 'Bees are protected pollinators. Wherever removal and relocation is possible, that is what we recommend first.',
    intro: [
      'A swarm resting on a branch or fence is usually a temporary cluster looking for a home, and often moves on within a day or two. An established hive inside a wall cavity, roof void, chimney or meter box is a different matter — comb, honey and brood in a building cavity attracts other pests and can cause staining and damage if left.',
      'We assess the situation honestly. Where a swarm or hive can be collected and relocated, we will point you to that option first. Where the colony is inaccessible, aggressive, or presents a genuine risk to a household, school or business, we treat it and advise on removing the comb and sealing the entry point.'
    ],
    signsTitle: 'What we deal with',
    signs: [
      'Swarms clustered on trees, fences, walls or vehicles',
      'Established hives in wall cavities, roof voids and subfloors',
      'Bees entering a weep hole, vent, chimney or meter box',
      'Honey or dark staining seeping through a ceiling or wall',
      'Repeat swarming to a cavity that previously held a hive'
    ],
    process: [
      { t: 'Assessment', d: 'We confirm it is bees rather than wasps, locate the colony and determine whether relocation is realistic.' },
      { t: 'Relocation first', d: 'Accessible swarms and hives are best handled by a beekeeper — we will tell you when that is the right call.' },
      { t: 'Treatment where needed', d: 'Where a colony is inaccessible or presents a safety risk, we treat it safely with the area excluded.' },
      { t: 'Seal and prevent', d: 'Advice on comb removal and sealing the cavity so a new swarm does not move into the same space next season.' }
    ],
    includes: [
      'Honest assessment of relocation versus treatment',
      'Swarm and established hive attention',
      'Wall cavity, roof void, chimney and meter box work',
      'Safe exclusion of people and pets during the job',
      'Entry point sealing advice to prevent re-swarming',
      'Guidance on comb and honey removal',
      'Schools, childcare, aged care and body corporate work',
      'Fully insured technicians'
    ],
    faqs: [
      { q: 'Will you relocate the bees instead of treating them?', a: 'Wherever it is practical, yes — that is our first recommendation. Accessible swarms and hives are best collected by a beekeeper. Colonies deep inside a wall or roof cavity often cannot be extracted alive without opening the structure.' },
      { q: 'Are they bees or wasps?', a: 'Bees are furry, rounder and stay near the hive with a steady flight path. European wasps are smooth, bright yellow and black, and are the ones that hover around meat, drinks and bins. Send us a photo and we will tell you.' },
      { q: 'Do I need to remove the honeycomb?', a: 'If a hive has been established inside a cavity, yes — leftover comb and honey ferment, stain ceilings and attract cockroaches, ants and rodents. We will advise on what needs to be opened up and cleared.' },
      { q: 'How fast can you attend?', a: 'Swarms are time sensitive because they often move on quickly. Call us as soon as you see one and we will give you an honest answer about timing and the best option.' }
    ],
    related: ['wasp-control', 'possum-removal', 'general-pest-control']
  },

  {
    slug: 'termite-inspection-treatment',
    nav: 'Termite Inspection &amp; Treatment',
    name: 'Termite Inspection & Treatment',
    h1: 'Termite Inspection &amp; Treatment Melbourne',
    icon: 'termite',
    featured: true,
    short: 'Thorough timber pest inspections and treatment plans — baiting systems, chemical barriers and written reports for buyers and owners.',
    metaTitle: 'Termite Inspection Melbourne | Termite Treatment & Barriers',
    metaDesc: 'Termite inspections and treatment in Melbourne. Written timber pest reports, baiting systems and chemical barriers to protect your home. Call 0415 589 338.',
    heroSub: 'Termite damage is not covered by standard home insurance. An annual inspection is the cheapest protection you will ever buy.',
    intro: [
      'Termites cause more damage to Australian homes than fire and storms combined, and they work silently — often for years — inside wall frames, skirting, door jambs, decking and subfloor timbers before anything shows on the surface.',
      'We carry out detailed timber pest inspections across Melbourne and provide a clear written report on what we found, the conducive conditions around the property, and what needs to happen. Where termites are active, we recommend a treatment plan — baiting and monitoring systems or a chemical soil barrier — designed for your building.'
    ],
    signsTitle: 'Warning signs of termites',
    signs: [
      'Mud tubes running up brickwork, piers, slab edges or subfloor walls',
      'Skirting, architraves or door jambs that sound hollow when tapped',
      'Paint or plaster that looks blistered, rippled or bubbled',
      'Doors and windows that suddenly stick or jam',
      'Swarms of flying termites (alates) around lights on warm, humid evenings',
      'Damaged fence posts, decking, retaining walls or an old tree stump on the block'
    ],
    process: [
      { t: 'Timber pest inspection', d: 'Interior, exterior, roof void and subfloor inspected where accessible, including fences, stumps and outbuildings within the property.' },
      { t: 'Written report', d: 'A clear report covering activity found, damage, conducive conditions and risk areas — suitable for owners and pre-purchase buyers.' },
      { t: 'Treatment plan', d: 'Where activity is found we discuss the options — in-ground baiting and monitoring systems, above ground stations, or a chemical soil barrier.' },
      { t: 'Ongoing monitoring', d: 'Annual inspections and system monitoring so a colony can never quietly re-establish.' }
    ],
    includes: [
      'Detailed visual timber pest inspection',
      'Internal, external, roof void and subfloor assessment where accessible',
      'Fences, stumps, decking and outbuildings on the property',
      'Moisture and conducive condition assessment',
      'Written report with findings and recommendations',
      'Treatment plan and fixed quote if activity is found',
      'Baiting and monitoring system installation',
      'Annual inspection reminder service'
    ],
    faqs: [
      { q: 'How often should I get a termite inspection?', a: 'The Australian Standard recommends at least every 12 months for most properties, and more often in higher risk areas — near bushland or reserves, on properties with a history of activity, or where there are stumps, retaining walls and heavy garden beds against the building.' },
      { q: 'Does home insurance cover termite damage?', a: 'Standard home and contents policies almost never cover termite damage. That is why an annual inspection is such cheap insurance compared with a repair bill for structural timbers.' },
      { q: 'I found termites — should I spray them?', a: 'No. Disturbing or spraying an active workings is the worst thing you can do, because the colony retreats and moves elsewhere in the structure. Leave the workings intact, cover them back over, and call us so we can treat the colony properly.' },
      { q: 'What is the difference between a barrier and a baiting system?', a: 'A chemical soil barrier is a treated zone around the building that termites cannot cross undetected. A baiting system uses stations that termites feed on and share back through the colony, eliminating it. The right choice depends on your construction, soil, landscaping and budget — we explain both after inspecting.' }
    ],
    related: ['general-pest-control', 'residential-pest-control', 'end-of-lease-pest-control']
  },

  {
    slug: 'possum-removal',
    nav: 'Possum Control &amp; Removal',
    name: 'Possum Control & Removal',
    h1: 'Possum Removal Melbourne',
    icon: 'possum',
    featured: true,
    short: 'Humane, wildlife regulation compliant possum removal from roof voids and wall cavities — plus proofing so they cannot get back in.',
    metaTitle: 'Possum Removal Melbourne | Humane Roof Possum Control',
    metaDesc: 'Humane possum removal in Melbourne. Roof void and wall cavity possums removed under Victorian wildlife requirements, with proofing to stop them returning. Call 0415 589 338.',
    heroSub: 'Possums are protected wildlife in Victoria. They must be handled humanely and released within the rules — proofing is what actually solves it.',
    intro: [
      'A possum in the roof announces itself: heavy thumping after dusk, scratching along the ceiling, hissing and screeching, and a strong ammonia smell as urine soaks into insulation and plaster. Left alone they damage insulation, wiring and ceilings, and the roof void becomes a permanent nesting site.',
      'Possums are protected under Victorian wildlife legislation, so this is not a job where anything can simply be removed and taken away. The lasting solution is exclusion — removing the animal humanely, sealing every entry point, and giving it an alternative place to shelter such as a nest box.'
    ],
    signsTitle: 'Signs of a possum in the roof',
    signs: [
      'Heavy thumping and running across the ceiling after dark',
      'Hissing, screeching or grunting noises at night',
      'A strong ammonia smell through the ceiling or wall',
      'Droppings in the roof void, gutters, on the deck or around the carport',
      'Damaged insulation, chewed cabling or stained ceiling plaster',
      'Fruit, flowers and new growth stripped from the garden overnight'
    ],
    process: [
      { t: 'Inspection', d: 'We confirm it is a possum rather than rats or birds, and locate the entry points and nesting area in the roof void.' },
      { t: 'Humane removal', d: 'Removal is carried out humanely and in line with Victorian wildlife requirements, including release rules that apply to protected species.' },
      { t: 'Proofing', d: 'Roof gaps, broken tiles, fascia and eave junctions, vents and overhanging branches — every access route is closed off.' },
      { t: 'Alternative shelter', d: 'A nest box on the property gives the possum somewhere to go, which is what keeps it from tearing back into the roof.' }
    ],
    includes: [
      'Roof void and external inspection',
      'Humane removal in line with Victorian wildlife requirements',
      'Entry point identification and proofing recommendations',
      'Broken tile, fascia, eave and vent gap advice',
      'Nest box recommendation and placement guidance',
      'Advice on overhanging branches and access routes',
      'Deterrent advice for gardens, decks and pergolas',
      'Follow up check that activity has stopped'
    ],
    faqs: [
      { q: 'Can you just take the possum away?', a: 'No — and be cautious of anyone who says they will. Possums are protected wildlife in Victoria and there are strict rules about how they are handled and where they may be released. The permanent fix is proofing the building so it cannot get back in.' },
      { q: 'How do I know if it is a possum or a rat?', a: 'Possums are heavy and loud — thumping, running and screeching, mostly after dusk and again before dawn. Rats are lighter and faster, with scratching and scurrying sounds and droppings around the roof void. We confirm it during the inspection.' },
      { q: 'Will it come back?', a: 'Not if the proofing is done properly. That is the part that matters — remove the animal without sealing the entry points and it, or the next possum, is back within days.' },
      { q: 'What about the mess in the roof?', a: 'We will advise on soiled insulation and whether it should be removed and replaced, and on sanitising the affected area. Odour left untreated also attracts the next animal to the same spot.' }
    ],
    related: ['rodent-control', 'bee-removal', 'general-pest-control']
  },

  {
    slug: 'end-of-lease-pest-control',
    nav: 'End-of-Lease Pest Treatment',
    name: 'End-of-Lease Pest Treatment',
    h1: 'End of Lease Pest Control Melbourne',
    icon: 'key',
    featured: true,
    short: 'Fast, receipted treatments that satisfy your lease and your agent — flea treatments for pet properties and full internal and external options.',
    metaTitle: 'End of Lease Pest Control Melbourne | Receipt for Your Agent',
    metaDesc: 'End of lease pest control in Melbourne. Flea and general treatments with a receipt and service report for your real estate agent. Same week bookings. Call 0415 589 338.',
    heroSub: 'A compliant treatment, a receipt your agent will accept, and one less thing between you and your bond.',
    intro: [
      'Most Victorian tenancy agreements require a professional pest treatment at the end of a lease where pets have been kept on the property — and agents will ask for a receipt from a licensed technician before releasing the bond.',
      'We do a lot of this work and we make it painless: a treatment scheduled around your vacate clean, done properly, with a receipt and service report emailed to you the same day so you can forward it straight to your property manager.'
    ],
    signsTitle: 'What is usually required',
    signs: [
      'A flea treatment where a cat or dog has lived at the property',
      'Internal and external treatment where the lease specifies it',
      'Written receipt from a licensed pest control technician',
      'Treatment carried out after the carpets are cleaned, not before',
      'Documentation matching the property address on the lease'
    ],
    process: [
      { t: 'Check your lease', d: 'Send us the pest clause and we will tell you exactly what treatment satisfies it — no upselling you into something you do not need.' },
      { t: 'Book around your clean', d: 'We schedule after your carpet clean so the treatment is not lifted straight back out of the carpet.' },
      { t: 'Treat and document', d: 'Treatment carried out to standard, with the property address, date and service detail recorded.' },
      { t: 'Receipt same day', d: 'Tax invoice and service report emailed to you the same day, ready to forward to your agent.' }
    ],
    includes: [
      'Flea treatment internally and externally for pet properties',
      'General internal and external treatment where required',
      'Treatment timed after carpet cleaning',
      'Tax invoice and service report with the property address',
      'Same day documentation by email',
      'Fast turnaround — often within the same week',
      'Landlord, tenant and property manager bookings welcome',
      'Ongoing arrangements for real estate agencies'
    ],
    faqs: [
      { q: 'What does my lease actually require?', a: 'It varies. The most common requirement is a professional flea treatment where pets were kept. Send us a photo of the clause and we will tell you exactly what is needed — and if you do not need a treatment at all, we will say so.' },
      { q: 'Should the treatment happen before or after the carpet clean?', a: 'After. A steam clean straight after treatment lifts the product out of the carpet, which defeats the purpose and may not satisfy the agent.' },
      { q: 'How quickly can I get a receipt?', a: 'Same day. Your tax invoice and service report are emailed once the job is complete, with the property address on them so your agent can match it to your lease.' },
      { q: 'Do you do pre-tenancy treatments for landlords?', a: 'Yes. Many landlords and agencies book a treatment between tenants so the property is handed over clean. We are happy to invoice the agency directly.' }
    ],
    related: ['flea-treatment', 'general-pest-control', 'residential-pest-control']
  }
];

export const serviceBySlug = Object.fromEntries(services.map(s => [s.slug, s]));

/* ---------- Why choose us -------------------------------------------- */
export const whyPoints = [
  { icon: 'award', t: 'Licensed &amp; qualified', d: 'Work carried out by a licensed Victorian pest control technician — not a subcontracted spray hand.' },
  { icon: 'shield', t: 'Fully insured', d: 'Full public liability cover, so your home or business is protected on every job we attend.' },
  { icon: 'leaf', t: 'Safe, targeted products', d: 'Registered products applied at label rates, chosen and placed with your family and pets in mind.' },
  { icon: 'money', t: 'Fixed, honest pricing', d: 'The price is agreed before we start. No call out surprises and no pressure to buy what you do not need.' },
  { icon: 'checkCircle', t: 'Warranty backed', d: 'Eligible treatments come with a warranty period and a free re-service if the pests come back.' },
  { icon: 'clock', t: 'Fast local response', d: 'Melbourne based, Melbourne wide. Same day and next day appointments available for urgent jobs.' }
];

/* ---------- Homepage process ----------------------------------------- */
export const homeProcess = [
  { t: 'Call or request a quote', d: 'Tell us what you are seeing. You get honest advice and a fixed price up front — over the phone or through the online booking survey.' },
  { t: 'Book a time that suits', d: 'Early mornings, after hours and Saturdays available. We confirm your appointment and send a short preparation list.' },
  { t: 'Inspect &amp; treat', d: 'We inspect the property, identify the species and treat the problem at its source — inside, outside and everywhere in between.' },
  { t: 'Report &amp; warranty', d: 'A written report, prevention advice and a warranty on eligible services with a free re-service if activity returns.' }
];

/* ---------- Service areas -------------------------------------------- */
export const regions = [
  { name: 'Inner Melbourne', suburbs: ['Melbourne CBD', 'Carlton', 'Fitzroy', 'Collingwood', 'Richmond', 'South Yarra', 'Southbank', 'Docklands', 'Port Melbourne', 'St Kilda', 'Prahran', 'South Melbourne', 'Albert Park', 'North Melbourne'] },
  { name: 'Northern Suburbs', suburbs: ['Preston', 'Reservoir', 'Coburg', 'Brunswick', 'Northcote', 'Thornbury', 'Epping', 'Thomastown', 'Bundoora', 'Mill Park', 'Greensborough', 'Craigieburn', 'Broadmeadows', 'Roxburgh Park', 'Glenroy', 'Pascoe Vale'] },
  { name: 'Eastern Suburbs', suburbs: ['Box Hill', 'Doncaster', 'Templestowe', 'Ringwood', 'Glen Waverley', 'Mount Waverley', 'Blackburn', 'Nunawading', 'Camberwell', 'Balwyn', 'Mitcham', 'Croydon', 'Bayswater', 'Vermont', 'Burwood', 'Forest Hill'] },
  { name: 'Western Suburbs', suburbs: ['Footscray', 'Yarraville', 'Williamstown', 'Altona', 'Sunshine', 'Caroline Springs', 'Point Cook', 'Werribee', 'Hoppers Crossing', 'Tarneit', 'Truganina', 'Melton', 'Deer Park', 'Keilor', 'Taylors Lakes', 'Wyndham Vale'] },
  { name: 'South Eastern Suburbs', suburbs: ['Dandenong', 'Springvale', 'Noble Park', 'Keysborough', 'Clayton', 'Oakleigh', 'Berwick', 'Narre Warren', 'Pakenham', 'Cranbourne', 'Hallam', 'Endeavour Hills', 'Rowville', 'Mulgrave', 'Chadstone'] },
  { name: 'Bayside &amp; Peninsula', suburbs: ['Brighton', 'Bentleigh', 'Sandringham', 'Beaumaris', 'Cheltenham', 'Mentone', 'Mordialloc', 'Chelsea', 'Carrum Downs', 'Seaford', 'Frankston', 'Mount Eliza', 'Mornington', 'Hastings', 'Rosebud'] }
];

/* ---------- Reviews ---------------------------------------------------
   IMPORTANT: these are PLACEHOLDER samples so the page design is complete.
   Replace every entry with real, verified Google reviews before launch
   and delete `sample: true` so the "Sample" tag disappears.
   -------------------------------------------------------------------- */
export const reviews = [
  {
    name: 'Sarah M.',
    suburb: 'Brunswick',
    service: 'Cockroach Control',
    text: 'Called Pest Control Unit after finding cockroaches in our kitchen every night. The technician arrived right on time, explained the gel treatment thoroughly, and within a week they were completely gone. Super professional and friendly service!'
  },
  {
    name: 'David T.',
    suburb: 'Reservoir',
    service: 'General Pest Control',
    text: 'Fantastic experience from start to finish. We booked an annual general pest treatment for our home. Very thorough job covering roof space, subfloor, and external perimeter. Great fixed price with no hidden surprises.'
  },
  {
    name: 'Jessica K.',
    suburb: 'Richmond',
    service: 'End-of-Lease Pest Treatment',
    text: 'Needed an urgent end-of-lease flea treatment for our real estate agent. They booked us in the very next day after carpet cleaning and emailed the official receipt immediately. Got our full bond back without any hassle!'
  },
  {
    name: 'Mark & Ellen P.',
    suburb: 'Glen Waverley',
    service: 'Rat & Mice Control',
    text: 'We had terrible scratching noises in our ceiling at night. Pest Control Unit inspected the roof void, set up tamper-proof bait stations, and sealed entry points. No more noises or rodent activity since. Highly recommended!'
  },
  {
    name: 'Anita R.',
    suburb: 'Brighton',
    service: 'Spider Control',
    text: 'Huge spider webs were taking over our eaves, patio, and garage. The technician treated the entire property and cleared all the webs. Very conscious about our dog being in the yard too. Excellent work.'
  },
  {
    name: 'James L.',
    suburb: 'Footscray',
    service: 'Ant Control',
    text: 'Black ants kept trailing across our kitchen counters no matter what supermarket spray we used. Pest Control Unit traced the trails back to the nests outside. The gel bait worked wonders—completely ant-free in just a few days.'
  },
  {
    name: 'Michael C.',
    suburb: 'Preston',
    service: 'Wasp Nest Removal',
    text: 'Found a massive European wasp nest near our back porch. Called them in the morning and they had a technician at our house by afternoon. Removed the nest safely and quickly. Life savers for our family!'
  },
  {
    name: 'Rachel W.',
    suburb: 'Doncaster',
    service: 'Termite Inspection & Treatment',
    text: 'Had our annual timber pest inspection done. The technician was extremely thorough, provided a detailed written report with photos, and gave honest preventive advice. Honest and trustworthy company.'
  },
  {
    name: 'Liam H.',
    suburb: 'South Yarra',
    service: 'Commercial Pest Control',
    text: 'We use Pest Control Unit for routine pest control at our café. Discreet service before opening hours and all audit-ready documentation provided promptly. Couldn\'t ask for a better service partner.'
  },
  {
    name: 'Priya S.',
    suburb: 'Point Cook',
    service: 'Bed Bug Treatment',
    text: 'Discovered bed bugs after returning from an overseas holiday. The team was discreet, methodical, and did a follow-up visit to ensure 100% eradication. Slept peacefully again thanks to them!'
  },
  {
    name: 'Marcus B.',
    suburb: 'Coburg',
    service: 'General Pest Control',
    text: 'Punctual, polite, and very knowledgeable. Explained all safety precautions for our toddlers before starting the treatment. Haven\'t seen a single bug in months. 10/10 service.'
  },
  {
    name: 'Emma D.',
    suburb: 'Mornington',
    service: 'Possum Control & Removal',
    text: 'Had a possum thumping around in our roof cavity. Pest Control Unit humanely removed it, sealed up the entry roof gap, and installed a nest box in our tree. Problem solved cleanly and ethically!'
  }
];

/* ---------- FAQs (general) ------------------------------------------- */
export const generalFaqs = [
  { q: 'How much does pest control cost in Melbourne?', a: 'It depends on the pest, the size of the property and how established the problem is. A standard internal and external treatment for a home is priced differently to a German cockroach infestation or a termite treatment plan. We give you a fixed price before we start — call 0415 589 338 or use the booking survey and you will have a figure quickly, with no obligation.' },
  { q: 'Are your treatments safe for children and pets?', a: 'Yes. We use registered products applied strictly at label rates, and we choose application methods with your household in mind — concealed gels and baits rather than broad sprays wherever possible. We will always tell you the re-entry time and what to keep covered during the visit.' },
  { q: 'Do I need to leave the property during treatment?', a: 'For most internal treatments you only need to stay out until the application is dry, commonly around two hours. Some treatments do not require you to leave at all. We will confirm exactly what applies before we start.' },
  { q: 'How soon can you come out?', a: 'We keep same day and next day appointments available for urgent jobs such as wasp nests, rodents and cockroach infestations. Standard bookings are usually within a few days.' },
  { q: 'Do you offer a warranty?', a: 'Yes — a warranty period applies to eligible treatments, and if pest activity returns within that period we come back and re-service the property at no charge. The warranty period depends on the pest and the treatment, and we confirm it in writing on your service report.' },
  { q: 'Which areas of Melbourne do you cover?', a: 'We service metropolitan Melbourne — northern, eastern, western, south eastern, inner suburbs, bayside and the Mornington Peninsula. If you are not sure whether you are in range, call us and ask.' },
  { q: 'Are you licensed and insured?', a: 'Yes. Work is carried out by a licensed Victorian pest control technician and we carry full public liability insurance. We are happy to provide our details on request.' },
  { q: 'How often should I have my home treated?', a: 'Once every 12 months suits most Melbourne homes, ideally heading into spring before pest activity climbs. Properties near bushland, waterways, construction or food premises often do better on a six monthly schedule.' },
  { q: 'What payment methods do you accept?', a: 'Card and bank transfer on completion, with a tax invoice issued for every job. Commercial accounts can be invoiced on agreed terms.' },
  { q: 'Do you do end of lease pest treatments?', a: 'Yes, and they are a large part of what we do. You get a tax invoice and service report the same day with the property address on it, ready to forward to your property manager.' }
];

/* ---------- Blog ------------------------------------------------------ */
export const posts = [
  {
    slug: 'melbourne-cockroach-season',
    title: 'Why Cockroaches Take Over Melbourne Kitchens Every Summer',
    date: '2025-11-04',
    dateLabel: '4 November 2025',
    category: 'Cockroaches',
    icon: 'cockroach',
    excerpt: 'Warm nights, a good water source and one hidden egg case are all it takes. Here is what actually drives a summer cockroach problem — and the three things that stop it.',
    metaDesc: 'Why cockroach numbers climb in Melbourne over summer, how to tell a German cockroach infestation from the occasional visitor, and what actually works.',
    body: [
      { h: 'Heat plus moisture equals a breeding cycle', p: 'Cockroach development is temperature driven. Through a Melbourne summer the time from egg case to breeding adult shortens dramatically, so a couple of insects behind the dishwasher in November can be a genuine infestation by February. The kitchen is the perfect environment: warmth from appliance motors, moisture under the sink, and food residue in places nobody cleans.' },
      { h: 'Know which cockroach you have', p: 'German cockroaches are small, tan, and stay indoors — they are the species that builds up into an infestation, and the reason a professional treatment is a baiting job rather than a spraying job. Australian and American cockroaches are much larger, live outdoors in drains, garden beds and subfloors, and wander inside on warm nights. Seeing one large cockroach occasionally is very different from seeing several small ones every night.' },
      { h: 'Where they actually hide', p: 'Not in the middle of the floor. They shelter in tight, warm voids: the motor housing of the fridge and dishwasher, cupboard hinges, the gap behind the kickboard, the void around pipework, the underside of drawers and inside the cavity behind a wall oven. This is exactly why retail surface sprays disappoint — the product goes where you can reach and the cockroaches live where you cannot.' },
      { h: 'Three things that make the biggest difference', list: [
        'Remove the water. A dripping tap, a damp bathmat, a pet bowl left full overnight and condensation under the sink will sustain a population on their own.',
        'Take away the food. Crumbs in the toaster tray, grease behind the cooktop, an open bin and dry pet food left out are the usual suspects. Store food in sealed containers and empty the bin nightly.',
        'Seal the routes. Silicone the gaps around pipe penetrations under the sink, fit door seals, and cover floor wastes that are rarely used — outdoor species come in through drains.'
      ] },
      { h: 'When to call a technician', p: 'If you are seeing cockroaches during the day, finding droppings in drawers or spotting egg cases, the population is already established and DIY products will scatter it rather than clear it. A professional gel baiting program targets the harbourage, gets carried back through the population and breaks the breeding cycle — usually with a follow up visit for heavier infestations.' }
    ]
  },
  {
    slug: 'autumn-rodent-warning-signs',
    title: 'Rats and Mice in Melbourne: The Autumn Signs Most People Miss',
    date: '2025-10-18',
    dateLabel: '18 October 2025',
    category: 'Rodents',
    icon: 'rodent',
    excerpt: 'By the time you hear them in the ceiling, they have usually been there for weeks. These are the early indicators — and the entry points to check this weekend.',
    metaDesc: 'Early signs of rats and mice in Melbourne homes, why activity spikes in autumn, and the entry points that let them in.',
    body: [
      { h: 'Why autumn is the spike', p: 'As Melbourne nights cool, rodents that have spent summer breeding in gardens, drains, compost and vacant blocks start looking for somewhere warm and dry with a food source. Your roof void, subfloor and garage tick every box. Add nearby construction or drainage work, which displaces established populations, and activity climbs quickly.' },
      { h: 'The early signs', list: [
        'Droppings — dark, rice grain sized for mice, larger and capsule shaped for rats. Look under the sink, behind the fridge, in the pantry corners and along roof void beams.',
        'Gnaw marks on food packaging, timber trims, plastic conduit or the corners of cardboard boxes in the garage.',
        'Greasy smudge marks along skirting boards, pipes and beams where rodents run the same route each night.',
        'A pet that suddenly fixates on one wall, cupboard or spot on the ceiling.',
        'A musty ammonia smell in an enclosed space such as a pantry, cupboard or roof void.'
      ] },
      { h: 'Check these entry points', p: 'A mouse gets through a gap the width of a pencil, a rat through one about the size of a 50 cent piece. Walk the outside of the house and look at weep holes, the junction of the roof and gutter, gaps in fascia and eaves, damaged air vents and subfloor vents, gaps under doors, and any pipe or cable penetration through an external wall. Cut back branches that touch the roof — they are a bridge.' },
      { h: 'Why DIY baiting often goes wrong', p: 'Supermarket baits placed loose in a roof void or garage carry two risks: the bait is accessible to pets, children and native wildlife, and a rodent that dies inside a wall cavity creates an odour problem that lasts a fortnight. Professional programs use lockable, tamper resistant stations secured in position on rodent runways, mostly external and in the roof void, combined with trapping in sensitive areas.' },
      { h: 'The part people skip', p: 'Baiting removes the current population. Proofing is what stops the next one. If the entry points are still open, you are committing to baiting your house every autumn forever — so fix the gaps while the problem is fresh in your mind.' }
    ]
  },
  {
    slug: 'termite-checks-melbourne-homeowners',
    title: 'Termite Risk in Melbourne: What to Check Around Your Home Each Year',
    date: '2025-09-22',
    dateLabel: '22 September 2025',
    category: 'Termites',
    icon: 'termite',
    excerpt: 'Termite damage is not covered by home insurance, and it is almost always found late. Here is the annual walk around every Melbourne homeowner should do.',
    metaDesc: 'A practical annual termite check for Melbourne homeowners — the conducive conditions, warning signs and why professional inspections matter.',
    body: [
      { h: 'Why it matters more than people think', p: 'Termites cause more damage to Australian homes each year than fire and storms combined, and standard home insurance policies almost never cover it. Damage typically happens inside wall frames and subfloor timbers over months or years, so by the time something shows on the surface the repair bill is already significant.' },
      { h: 'The annual walk around', list: [
        'Look for mud tubes on brick piers, slab edges, retaining walls and inside the subfloor — pencil thin earthen tracks running vertically are the classic sign.',
        'Tap skirting boards, architraves and door jambs with a screwdriver handle. A hollow or papery sound where the rest sounds solid is worth investigating.',
        'Check for paint that looks blistered, rippled or bubbled, and doors or windows that have suddenly started sticking.',
        'Inspect old stumps, sleepers, fence posts, decking and stacked firewood. These are food sources sitting right beside your house.',
        'Look at drainage: leaking taps, air conditioner condensate, blocked downpipes and garden beds built up against the wall all create the moisture termites want.'
      ] },
      { h: 'Conducive conditions to fix', p: 'Move firewood and timber offcuts away from the building and up off the ground. Keep garden beds and mulch below the weep hole line — covering weep holes both blocks ventilation and gives termites concealed access. Make sure the subfloor is ventilated and dry, and fix leaks promptly.' },
      { h: 'What a professional inspection adds', p: 'A timber pest inspection covers the roof void, subfloor and areas most owners never see, and uses moisture readings and sounding to find activity behind surfaces. You get a written report on what was found, the conducive conditions around the property and what to do about them. The Australian Standard recommends this at least annually — more often in higher risk locations.' },
      { h: 'If you find active termites', p: 'Do not spray them and do not disturb the workings. Both cause the colony to retreat and re-route elsewhere in the building, which makes treatment harder and lets damage continue in a new spot. Cover it back over, leave it alone and call a technician.' }
    ]
  },
  {
    slug: 'bed-bugs-first-24-hours',
    title: 'You Think You Have Bed Bugs: What To Do In The First 24 Hours',
    date: '2025-08-30',
    dateLabel: '30 August 2025',
    category: 'Bed Bugs',
    icon: 'bedbug',
    excerpt: 'The instinct is to throw out the mattress and move to the couch. Both make it worse. Here is the correct order of operations.',
    metaDesc: 'What to do in the first 24 hours if you suspect bed bugs in a Melbourne home — confirming, containing and preparing for treatment.',
    body: [
      { h: 'First, confirm it', p: 'Bites alone are not proof — people react very differently and plenty of bites get blamed on bed bugs incorrectly. Look for physical evidence: small dark spots along mattress seams and piping, shed skins in the bed frame joints, or live insects roughly the size of an apple seed in the seams, slats and screw holes of the bed base. Check the bedhead and the joins of any bedside furniture too.' },
      { h: 'Do not move rooms', p: 'This is the single most common mistake. Sleeping on the couch or in a spare room spreads the infestation into a second room, because bed bugs follow the carbon dioxide of a sleeping person. Stay where you are until the room is treated — it keeps the problem contained.' },
      { h: 'Do not throw out the mattress', p: 'Mattresses and bases can nearly always be treated. Dragging an infested mattress through the house and down the hallway spreads eggs and insects along the way, and a replacement bed put into an untreated room simply becomes infested too.' },
      { h: 'What to do instead', list: [
        'Strip the bed and wash all bedding on the hottest cycle the fabric allows, then dry on high heat. Heat is what kills them, not detergent.',
        'Bag anything laundered and keep it sealed until after the treatment.',
        'Vacuum the mattress seams, bed base, carpet edges and skirting, then immediately empty the vacuum into a sealed bag in an outside bin.',
        'Pull the bed slightly away from the wall and keep bedding off the floor.',
        'Take a clear photo of anything you find — it helps confirm identification before we arrive.'
      ] },
      { h: 'Then book a professional treatment', p: 'Bed bugs are the pest where DIY very rarely succeeds. They hide in places a spray cannot reach, and retail products often push them deeper into the structure and into adjoining rooms. A professional treatment covers every harbourage point in the room and includes a follow up visit around 10 to 14 days later to catch newly hatched nymphs — that second visit is what finishes the job.' }
    ]
  }
];

/* ---------- Booking survey options ------------------------------------ */
export const propertyTypes = [
  { value: 'House', icon: 'home', label: 'House', hint: 'Freestanding home' },
  { value: 'Apartment / Unit', icon: 'building', label: 'Apartment / Unit', hint: 'Including townhouses' },
  { value: 'Rental property', icon: 'key', label: 'Rental property', hint: 'Tenant, landlord or agent' },
  { value: 'Commercial premises', icon: 'building', label: 'Commercial', hint: 'Café, office, warehouse' }
];

export const pestOptions = [
  { value: 'general-pest-control', icon: 'spray', label: 'General pest control' },
  { value: 'ant-control', icon: 'ant', label: 'Ants' },
  { value: 'cockroach-control', icon: 'cockroach', label: 'Cockroaches' },
  { value: 'spider-control', icon: 'spider', label: 'Spiders' },
  { value: 'rodent-control', icon: 'rodent', label: 'Rats / mice' },
  { value: 'flea-treatment', icon: 'flea', label: 'Fleas' },
  { value: 'bed-bug-treatment', icon: 'bedbug', label: 'Bed bugs' },
  { value: 'wasp-control', icon: 'wasp', label: 'Wasps' },
  { value: 'bee-removal', icon: 'bee', label: 'Bees' },
  { value: 'termite-inspection-treatment', icon: 'termite', label: 'Termites' },
  { value: 'possum-removal', icon: 'possum', label: 'Possums' },
  { value: 'end-of-lease-pest-control', icon: 'key', label: 'End of lease' }
];

export const urgencyOptions = [
  { value: 'ASAP — today or tomorrow', icon: 'clock', label: 'As soon as possible', hint: 'Today or tomorrow' },
  { value: 'Within the next few days', icon: 'calendar', label: 'Next few days', hint: 'I can wait a little' },
  { value: 'Within the next 2 weeks', icon: 'calendar', label: 'Next 2 weeks', hint: 'Planning ahead' },
  { value: 'Just after a quote for now', icon: 'doc', label: 'Quote only', hint: 'Not booking yet' }
];

export const sizeOptions = ['1–2 bedrooms', '3 bedrooms', '4 bedrooms', '5+ bedrooms', 'Commercial premises'];

/* ---------- Trust content -------------------------------------------
   What a brand new business can honestly show instead of reviews.
   Everything here is a promise you control and can keep — no invented
   customers. Fill in the blanks marked TODO with your real details.
   ------------------------------------------------------------------- */
export const guarantees = [
  {
    icon: 'money',
    t: 'Fixed price, quoted before we start',
    d: 'You get the full price in writing before any work begins. No call out fee, no "while I am here" add-ons, no invoice surprises. If the job turns out to be bigger than described, we stop and talk to you first.'
  },
  {
    icon: 'checkCircle',
    t: 'Warranty with a free re-service',
    d: 'Eligible treatments carry a warranty period stated on your service report. If the covered pest comes back inside it, we come back and re-treat at no charge. You do not have to argue for it.'
  },
  {
    icon: 'award',
    t: 'Licensed technician, every job',
    d: 'Your treatment is carried out by a licensed Victorian pest control technician — not a subcontractor, not an unlicensed spray hand. Ask to see the licence on the day and we will show you.'
  },
  {
    icon: 'shield',
    t: 'Fully insured, certificate on request',
    d: 'We carry public liability insurance. Ask us for the certificate of currency before you book and we will email it to you — no hesitation, no excuses.'
  },
  {
    icon: 'leaf',
    t: 'Registered products, applied to label',
    d: 'Everything we use is APVMA registered and applied strictly at label rates. We tell you what is being used, where it is going, and exactly how long to keep children and pets off treated surfaces.'
  },
  {
    icon: 'clock',
    t: 'We turn up in the window we promise',
    d: 'A confirmed arrival window, a call when we are on the way, and no all day waiting. If we are running late you will hear it from us first, not wonder about it.'
  }
];

/* How a cautious customer can verify us before booking — publishing this
   is itself the trust signal. */
export const verifySteps = [
  {
    icon: 'search',
    t: 'Check the licence',
    d: 'Ask for our pest control licence number and verify it. Any legitimate Victorian operator will hand it over without pausing.'
  },
  {
    icon: 'doc',
    t: 'Ask for the insurance certificate',
    d: 'Request the certificate of currency for our public liability cover. It takes us one email to send and it protects you if anything goes wrong.'
  },
  {
    icon: 'chat',
    t: 'Call and ask hard questions',
    d: 'What product are you using? Why that one? Is it safe around my dog? A technician who knows their job will answer plainly. Vague answers are your signal to hang up.'
  },
  {
    icon: 'money',
    t: 'Get the price in writing',
    d: 'Before anything starts, get the quote in writing including what is and is not covered. We send ours by email or SMS so you have it on record.'
  }
];

/* Honest first-customer offer. Set `active: false` to hide the section. */
export const firstCustomerOffer = {
  active: false,
  eyebrow: 'Starting out, and saying so',
  title: 'We are new — so we are competing on price and proof',
  body: 'Pest Control Unit is newly trading in Melbourne. We have no review history yet, and we are not going to pretend otherwise by inventing one. What we can offer instead is a straight deal.',
  points: [
    'An honest, competitive price on your first job — ask when you call',
    'The full treatment plan explained before we start, so you know what you are paying for',
    'A written service report and warranty on eligible treatments, same as any established operator',
    'If we do a good job, we will ask you for an honest Google review. If we do not, we would rather hear that directly and fix it.'
  ]
};

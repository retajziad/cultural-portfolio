// HIRFATNA — V5 (26 Nov 2026), from HIRFATNA_Claude_Ready_Package_V3.
// Sources: Retaj's 2025 proposal deck (pp. 1–15 only),
// HIRFATNA_Portfolio_Content_V3.md (approved public copy) and the three 2026 PDFs in /public/docs/hirfatna/.
// Authorship: Retaj conceived and developed the 2025 project.
// Three layers are kept visually separate on the page:
//   original  = 2025 independent proposal by Retaj
//   designed  = 2026 proposed extension (not piloted)
//   untested  = pilot / partners / impact — nothing exists yet

// The ten entries of the 2025 proposal calendar (deck p.12; initiative detail from pp.7–11).
// Event names are the proposal's INTENDED CONTEXTS, never partners or confirmed placements.
// Deck p.13 lists one "expected budget" figure per entry with no currency stated; those figures are
// deliberately not displayed. See the provenance note in the `strategy` section.
export const hirfatnaCalendar = [
  { m: 1,  month: 'January',  platform: 'Launch of the Year of Handicrafts', sector: 'launch',
    initiative: 'Announce craft-support strategies and launch the first initiatives.' },
  { m: 2,  month: 'February', platform: 'Riyadh culinary festival + LEAP', sector: 'gastronomy',
    initiative: '“The Saudi Chef × Handicrafts”: dishes served in handmade pottery and dallah; smart craft vending points.' },
  { m: 3,  month: 'March',   platform: 'Future aviation forum', sector: 'travel',
    initiative: '“Travel with Culture”: handmade pieces inside traveller amenity kits, reflecting regional crafts.' },
  { m: 5,  month: 'May',     platform: 'Formula 1 — Jeddah', sector: 'sport',
    initiative: '“Our Craft at Speed”: hand-carved and leather-worked gifts for guests and drivers; limited-edition craft pieces.' },
  { m: 6,  month: 'June',   platform: 'Jeddah Season', sector: 'public',
    initiative: '“The Interactive Craft Truck”: a mobile workshop for henna, pottery, embroidery and woodcraft, with direct sales from makers.' },
  { m: 7,  month: 'July – August', platform: 'Gamers8 esports season', sector: 'gaming',
    initiative: '“Our Craft in Games”: Sadu-inspired controller covers, apparel and in-game heritage costumes.' },
  { m: 9,  month: 'September', platform: 'Saudi National Day 95', sector: 'identity',
    initiative: '“Our Craft & National Identity”: exclusive pieces, a public campaign and roaming craft carts with workshops for children and adults.' },
  { m: 10, month: 'October', platform: 'Riyadh Fashion Week', sector: 'fashion',
    initiative: '“Our Craft in Fashion”: designer collaborations and a heritage streetwear line drawing on Sadu, Najdi embroidery, leather and henna patterns.' },
  { m: 11, month: 'November', platform: 'Investment summit', sector: 'gifting',
    initiative: '“Official Treasures”: handmade awards and gifts in carved wood, copper and decorated leather in place of standard shields.' },
  { m: 12, month: 'December', platform: 'Red Sea film festival', sector: 'screen',
    initiative: '“Our Craft in Cinema”: crafts in set and costume design, a short documentary series on artisans, and a festival pavilion.' },
];

export const hirfatnaSectors = {
  launch:     'Launch',
  gastronomy: 'Gastronomy',
  travel:     'Travel',
  sport:      'Sport',
  public:     'Public realm',
  gaming:     'Gaming',
  identity:   'National identity',
  fashion:    'Fashion',
  gifting:    'Official gifting',
  screen:     'Screen',
};

// 2026 proposed extension — HIRFATNA LIVE / The Craft Studio (Programme & Curatorial Brief p.2).
export const hirfatnaJourney = [
  { n: '01', title: 'Encounter', time: '1–2 min', q: 'What is happening here?',
    body: 'A readable entrance cue names the craft, says what the session involves and that visitors can watch without taking part.' },
  { n: '02', title: 'Meet the Maker', time: '2–3 min', q: 'Who keeps this practice alive?',
    body: 'A practitioner-approved introduction — and, when possible, the practitioner in person — with clear attribution for every story and object.' },
  { n: '03', title: 'See the Process', time: '3–4 min', q: 'How is it made?',
    body: 'A short, practitioner-led explanation of one selected material or skill, with materials handled safely.' },
  { n: '04', title: 'Try a Technique', time: '8–10 min', q: 'What does the work require?', optional: true,
    body: 'Optional, supervised participation, adapted to age, ability and sensory needs. No pressure to make a souvenir.' },
  { n: '05', title: 'Continue the Story', time: '~2 min', q: 'What can I remember or learn next?',
    body: 'One reflection question, an optional learning resource, and optional, independent ways to support the artisan.' },
];

// Activation Run Sheet (2026, illustrative — not booked or implemented).
export const hirfatnaRunShow = [
  { t: '−90 to −45 min', what: 'Site setup: route, display, supplies and power', who: 'Operations lead', ready: 'Permission, safe materials, signage' },
  { t: '−45 to −20 min', what: 'Practitioner briefing: confirm consent, interpretation and safety', who: 'Practitioner + producer', ready: 'Approved text, agreement and safety plan' },
  { t: '−20 to 00:00', what: 'Dry run; accessibility checks; open queue registration', who: 'Facilitator + visitor support', ready: 'Access alternatives, queue cap' },
  { t: '00:00 – 00:20', what: 'Guided encounter 1: meet, see, try, reflect', who: 'Practitioner + facilitator', ready: 'Materials, observation option' },
  { t: '00:20 – 00:30', what: 'Reset and collect optional feedback', who: 'Facilitator + operations', ready: 'Waste handling, accessible survey' },
  { t: '00:30 – 04:00', what: 'Repeat the 30-minute cycle as viable', who: 'All live roles', ready: 'Monitor delays, wait time and safety' },
  { t: 'Close + 30 min', what: 'Safe pack-down; tally; practitioner debrief', who: 'All roles', ready: 'Feedback, incident log, stock' },
];

export const hirfatnaDecisions = [
  { trigger: 'The queue exceeds two session capacities', action: 'Pause walk-up bookings, show the next available time and keep the watch-only route open.' },
  { trigger: 'The practitioner is late or unavailable', action: 'Do not run an unauthorised demonstration or attribute one to them. Switch to source-credited static interpretation, or postpone.' },
  { trigger: 'The technique is unsafe for open participation', action: 'Keep a guided demonstration and a safe analogue activity only if the practitioner and venue approve; otherwise watch-only.' },
];

export const hirfatnaGates = [
  'Practitioner co-design and consent', 'Cultural content approval', 'Site permission', 'Safe materials',
  'Accessibility review', 'Staff briefing', 'Setup rehearsal', 'Incident response', 'Budget quotes',
];

export const hirfatnaRoles = [
  { role: 'Craft practitioner', body: 'Leads interpretation, approves knowledge claims and technique; compensated for preparation and event time.' },
  { role: 'Cultural facilitator', body: 'Audience orientation, activity scaffolding, cultural content in approved language.' },
  { role: 'Operations & queue lead', body: 'Sign-ups, capacity, materials, timing and escalation.' },
  { role: 'Visitor access support', body: 'Alternative formats, wayfinding, assistance and access feedback.' },
];

export const hirfatnaBudget = [
  ['Practitioner fee', 'Consultation + preparation + delivery + any content-use terms'],
  ['Staffing', 'Facilitator, queue/operations and access-support hours'],
  ['Materials', 'Unit cost per booked participant × estimated participants + reset stock'],
  ['Installation', 'Vehicle or booth, fit-out, venue fees and power if required'],
  ['Access + interpretation', 'Signage, translation/captioning, accessible activity formats'],
  ['Logistics and protection', 'Transport, setup, safety, insurance and venue permissions as applicable'],
  ['Learning and contingency', 'Feedback/documentation and an explicitly approved contingency'],
];

export const hirfatnaIndicators = [
  { k: 'Cultural understanding', v: 'An optional exit question: can a visitor name one technique, material or new fact?' },
  { k: 'Participation and access', v: 'Actual enrolment, observation-only uptake, waiting time and drop-off points — during a future pilot.' },
  { k: 'Practitioner quality review', v: 'A post-session assessment by the practitioner — only if a practitioner takes part.' },
  { k: 'Operational delivery', v: 'Sessions started on schedule, materials use, incidents and reset time.' },
  { k: 'Potential economic support', v: 'Optional, consented, aggregate artisan product interactions or sales — not evidence of wider sector impact.' },
];

export const hirfatnaDocs = [
  { file: 'HIRFATNA_Programme_and_Curatorial_Brief.pdf', title: 'Programme and Curatorial Brief', pages: 4, kb: 55,
    body: 'Provenance, curatorial proposition, learning intentions, audience hypotheses, the five-moment visitor experience, delivery gates and the budget and evaluation framework.' },
  { file: 'HIRFATNA_Activation_Run_Sheet.pdf', title: 'Activation Run Sheet', pages: 1, kb: 46,
    body: 'An illustrative four-hour run of show with lead roles, go/no-go checks and live decision rules.' },
  { file: 'HIRFATNA_Evaluation_Plan.pdf', title: 'Evaluation Plan', pages: 1, kb: 46,
    body: 'Proposed indicators, sample optional visitor questions and data-stewardship rules. No results collected.' },
];

export default {
  slug: 'hirfatna',
  order: 2,
  featured: true,
  strand: 'activate',
  name: 'Hirfatna',
  subname: 'Independent cultural programme proposal · 2025  /  Programme-design extension · 2026 (proposed)',
  headline: 'A year of craft, beyond the craft fair.',
  tagline: 'Where the event meets the maker.',
  statusLine: 'Concept only. Not delivered or funded.',
  intro: 'I independently developed Hirfatna for a 2025 handicrafts hackathon around one question: what if Saudi craft practices could become part of the events people already attend? I built a proposed year-long programme calendar connecting crafts with food, fashion, film, sport, travel and public celebrations, alongside activation concepts, early budget estimates and the final presentation. In 2026, I expanded one of my original concepts — the interactive craft truck — into a more detailed cultural experience and delivery-planning study.',
  insight: 'Craft alone is not the experience. The encounter is.',
  summary: 'An independently developed 2025 cultural programme proposal that places Saudi crafts inside the events people already attend — extended in 2026 into a proposed, not-yet-piloted craft studio experience. Concept only; not delivered or funded.',
  status: 'competition',
  statusExtra: 'proposed',
  tags: ['programming', 'crafts', 'experiences'],
  meta: {
    type: 'Cultural programme concept and programme-design extension',
    year: '2025 · 2026',
    area: 'Cultural Programming · Handicrafts',
    role: 'Sole concept originator and developer of the 2025 proposal: research, strategy, calendar, activation ideas, preliminary budget estimates and presentation. Author of the 2026 extension.',
    roleVerified: true,
    context: 'Handicrafts Hackathon 2025 — marketing & sustainability track',
    collaborators: 'Independent project',
  },
  glance: {
    decision: 'Treat the events people already attend as infrastructure for craft (2025) — then put the maker and the practice before the product (2026).',
    produced: '2025: a 17-page independent proposal with a ten-entry calendar, activation ideas and preliminary budget estimates. 2026: a programme and curatorial brief, a run sheet and an evaluation plan.',
    validate: 'Everything beyond paper: practitioner consultation, venue, costs and a pilot. No event, partnership, funding or result exists.',
  },
  palette: { accent: '#7E2A26', tint: '#EFE6DC', ink: '#1F1410', onAccent: '#FEFCF7' },
  cover: { kind: 'native', name: 'calendar' },
  sections: [
    {
      id: 'question',
      layer: 'original',
      kicker: '01 — The question',
      title: 'What if craft could meet people where they already gather?',
      blocks: [
        { t: 'statement', lines: ['Craft alone is not the experience.', 'The encounter is.'] },
        { t: 'p', text: 'Saudi crafts are living knowledge, not merely objects or decorative patterns. My original proposal used the context of Saudi Arabia\'s 2025 Year of Handicrafts to ask how craft practices and their makers could reach people through existing public gatherings. It sought both cultural visibility and economic opportunity; it did not record delivered events or measured outcomes.' },
        { t: 'sources', items: [
          { label: 'Ministry of Culture — Cultural Years: Year of Handicrafts 2025 (context, not a partnership)', url: 'https://www.moc.gov.sa/en/Modules/Pages/Cultural-Years' },
        ] },
      ],
    },
    {
      id: 'strategy',
      layer: 'original',
      kicker: '02 — The original strategy',
      title: 'One calendar. Many ways to encounter craft.',
      blocks: [
        { t: 'lead', text: 'I proposed linking craft initiatives to an annual cycle of public events: handmade gifts, festival dining, fashion collaborations, film-related storytelling, gaming applications, mobile workshops and community engagement.' },
        { t: 'cards', items: [
          { title: 'Bring craft into major gatherings', body: 'Fashion, food, film, sport and visitor experiences — craft as part of the event, not a stall beside it.' },
          { title: 'Create routes to discovery and commerce', body: 'Pop-ups, mobile demonstrations and sales touchpoints.' },
          { title: 'Support continuity of practice', body: 'Community learning, training ideas and material reuse.' },
        ] },
        { t: 'module', name: 'hirfatna-calendar' },
        { t: 'note', tone: 'integrity', text: 'Provenance of the numbers. The 2025 presentation also contained a preliminary budget table: one “expected budget” figure per calendar entry, ten in all. The source does not state a currency, and the figures were never quotes, secured funds or spending — so they are not shown here, and none of them is the cost of the 2026 activation below.' },
      ],
    },
    {
      id: 'pivot',
      layer: 'designed',
      kicker: '03 — The important decision',
      title: 'From merchandise to meaning.',
      blocks: [
        { t: 'p', text: 'The original concept offered several routes to visibility, including buying craft products. A stronger cultural-programming approach starts earlier: before asking a visitor to purchase, help them understand whose knowledge the object holds, why a technique matters and what it takes to practise it.' },
        { t: 'module', name: 'hirfatna-pivot' },
        { t: 'p', text: 'The 2025 proposal did not ignore cultural meaning. The 2026 extension makes that dimension explicit and operational.' },
      ],
    },
    {
      id: 'live',
      layer: 'designed',
      kicker: '04 — Signature activation',
      title: 'HIRFATNA LIVE — The Craft Studio',
      blocks: [
        { t: 'lead', text: 'Meet the maker. Understand the technique. Try a process. Carry the story forward.' },
        { t: 'p', text: 'The extension adapts the interactive craft truck from my 2025 proposal into a small, mobile learning programme, focused on one craft and one approved learning objective per activation. A qualified practitioner would co-decide the craft, the story, the demonstration, the participation method and the conditions of representation if a pilot goes ahead.' },
        { t: 'note', tone: 'proposed', text: 'Proposed programme-design extension · 2026 · not piloted. There is no participating artisan yet, and no craft demonstration has been authorised, booked or filmed. The craft technique is not chosen until a practitioner is consulted.' },
      ],
    },
    {
      id: 'journey',
      layer: 'designed',
      kicker: '05 — Visitor journey',
      title: 'Five moments. One deeper understanding.',
      blocks: [
        { t: 'module', name: 'hirfatna-route' },
      ],
    },
    {
      id: 'backstage',
      layer: 'designed',
      kicker: '06 — Behind the programme',
      title: 'A cultural experience is also an operational system.',
      blocks: [
        { t: 'p', text: 'Illustrative scenario, not an approved event: one four-hour pop-up with eight possible 30-minute slots — a 20-minute guided encounter, then ten minutes to reset materials and collect optional feedback — and at most eight seats per hands-on session.' },
        { t: 'module', name: 'hirfatna-runshow' },
        { t: 'note', tone: 'integrity', text: 'Up to 64 seats (8 slots × 8 seats) is a theoretical maximum under these assumptions. It is not forecast attendance, a booking figure or a result.' },
        { t: 'module', name: 'hirfatna-ops' },
      ],
    },
    {
      id: 'viability',
      layer: 'designed',
      kicker: '07 — The business behind the programme',
      title: 'What would it take to deliver responsibly?',
      blocks: [
        { t: 'module', name: 'hirfatna-budget' },
        { t: 'p', text: 'A practitioner must be credited and fairly compensated for their time and knowledge, whether or not products sell. Participation, documentation, adaptation and image use require explicit agreement. No practitioner has been consulted yet, so nothing on this page implies co-design has happened.' },
        { t: 'sources', items: [
          { label: 'UNESCO — Ethical Principles for Safeguarding Intangible Cultural Heritage', url: 'https://ich.unesco.org/en/ethics-and-ich-00866' },
        ] },
      ],
    },
    {
      id: 'measures',
      layer: 'untested',
      kicker: '08 — What success might mean',
      title: 'Measure understanding, not just footfall.',
      blocks: [
        { t: 'facts', items: hirfatnaIndicatorsAsFacts() },
        { t: 'p', text: 'Research ethics: no collection of personal data or images without a clear purpose and consent, and aggregate reporting wherever practical. Zero results have been measured.' },
      ],
    },
    {
      id: 'documents',
      layer: 'designed',
      kicker: '09 — Documents',
      title: 'The planning, in full.',
      blocks: [
        { t: 'p', text: 'Three documents I authored as the 2026 proposed extension. They were not part of the 2025 hackathon submission, and none describes a delivered event.' },
        { t: 'module', name: 'hirfatna-docs' },
      ],
    },
    {
      id: 'reflection',
      layer: 'untested',
      kicker: '10 — Outcome and reflection',
      title: 'The proposal was the beginning. The questions behind delivery were the learning.',
      blocks: [
        { t: 'lead', text: 'Hirfatna remained an independently developed proposal. No craft truck was deployed, no festival partnership was secured and no audience outcomes were measured.' },
        { t: 'p', text: 'Revisiting the idea as a cultural programme made the missing decisions visible: who has authority over a craft narrative, how makers are compensated, how visitors with different needs can participate, what the activity costs, and how learning could be evaluated. The next credible step would be practitioner consultation and a small pilot — not a claim of impact before one exists.' },
      ],
    },
  ],
};

function hirfatnaIndicatorsAsFacts() {
  return hirfatnaIndicators.map(i => ({ k: i.k, v: i.v, state: 'open' }));
}

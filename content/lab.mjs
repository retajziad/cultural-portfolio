// Cultural Programme Lab — ONE proposal, three views.
// "Sadu in Motion / The Missing Thread" — a 2026 proposed extension of Retaj's independent sports-object concept.
// Rules: every visitor-facing fact cites the UNESCO record; interpretation is labelled as interpretation;
// nothing here was delivered, contacted, piloted or measured.

export const UNESCO_SADU = {
  label: 'UNESCO — Traditional weaving of Al Sadu (Representative List, file 02158)',
  url: 'https://ich.unesco.org/en/RL/traditional-weaving-of-al-sadu-02158',
  url2020: 'https://ich.unesco.org/en/decisions/15.COM/8.B.4',
  url2025: 'https://ich.unesco.org/en/decisions/20.COM/7.B.54',
  note: 'Original inscription, 2020: Saudi Arabia and Kuwait (decision 15.COM 8.B.4). Extended inscription, 2025: nomination file 02158 (decision 20.COM 7.b.54), with communities in Qatar joining. Facts below were re-checked against the current record on 27 Nov 2026.',
};

export const LAB = {
  slugTitle: 'Cultural Programme Lab',
  proposal: 'Sadu in Motion / The Missing Thread',
  invite: 'Don\'t just view my work. Experience how I think.',
  cta: 'Enter the Cultural Programme Lab',
  lede: 'One proposal, seen three ways: as the visitor meets it, as a programmer plans it, and as an evidence editor checks it. Switch at any point — the view changes, the project and your place in it do not.',
  status: 'Original independent concept (date unconfirmed) · The Missing Thread: 2026 proposed extension · not delivered · pilot not conducted',
  views: {
    experience: { label: 'Experience it', sub: 'as a visitor' },
    programme:  { label: 'Programme it', sub: 'backstage' },
    verify:     { label: 'Verify it',       sub: 'sources & decisions' },
  },
  context: {
    title: 'Your place in the experience',
    frame: 'Frame',
    lenses: 'Threads opened',
    choice: 'Your next thread',
    none: 'not yet',
    stationNow: 'In the programme, this is',
  },
};

// ---------------- EXPERIENCE IT ----------------
export const FRAMES = [
  {
    id: 'A', station: 1,
    kicker: 'A · The object',
    title: 'You can see the pattern. Can you see the story?',
    body: 'A football wrapped in a band of Al Sadu-inspired geometry. My original concept put patterns like this on sports objects, a football among them. This illustration was drawn new for the Lab to stand in for that idea. Look at it for a moment before you go on.',
    tag: 'New illustration for this Lab · represents an independent concept · not original deck artwork · nothing was manufactured',
    next: 'Look closer',
  },
  {
    id: 'B', station: 2,
    kicker: 'B · Three threads',
    title: 'A pattern on its own cannot explain a living craft.',
    body: 'Pull one thread at a time. Each one is short, sourced, and yours to open in any order.',
    next: 'Who should tell this story?',
  },
  {
    id: 'C', station: 3,
    kicker: 'C · The missing thread',
    title: 'The missing thread is people.',
    body: 'Turning a craft into a contemporary experience borrows something that belongs to its practitioners. In this proposal, that borrowing would come with conditions.',
    points: [
      'Practitioners lead the craft moments — the design concepts never stand in for them.',
      'Names appear only with consent; time and knowledge are paid for.',
      'No motif is given a meaning that a practitioner or published source has not confirmed.',
    ],
    seat: 'This space is kept for a practitioner\'s own words. None are shown, because no practitioner has been consulted yet.',
    next: 'Choose your next thread',
  },
  {
    id: 'D', station: 4,
    kicker: 'D · Your thread',
    title: 'Which thread would you follow next?',
    body: 'There is no right answer. In the proposed programme, your choice would shape what you do next on site. Here, it stays on this page.',
    reveal: 'See how this experience was programmed',
  },
];

export const LENSES = [
  {
    id: 'people', label: 'People',
    fact: 'UNESCO names older Bedouin women who are master weavers as Al Sadu\'s primary bearers. They pass the skills on mostly within their own households; associations and educational organisations now also teach through classes, workshops and exhibitions. The record ties the practice to the importance of women\'s roles in Bedouin society.',
    read: 'A fan plaza is full of people who have never met a weaver. The experience should make that meeting possible, not replace it.',
  },
  {
    id: 'practice', label: 'Practice',
    fact: 'Al Sadu is woven on a ground loom from natural fibres found in the weavers\' environment, producing a tightly woven, durable textile. Its quality depends on spinning and weaving: according to UNESCO, the finer the yarn, the more delicate the structure and pattern.',
    read: 'So the pattern is an outcome of skill in the hand, not a graphic added afterwards. Printing it on a ball shows the result but hides the work.',
  },
  {
    id: 'place', label: 'Place',
    fact: 'UNESCO links Al Sadu to the desert and lists it as practised in Saudi Arabia, Kuwait and Qatar. Its geometric designs, repeated in rhythm and symmetry, are described as reflecting the desert environment; over time the textile has moved from a functional object toward a symbol of shared tradition.',
    read: 'A stadium is far from the desert. The honest move is to say where the craft comes from, instead of borrowing its look and leaving its place behind.',
  },
];

export const CHOICES = [
  { id: 'watch',  label: 'Watch a weaver at work', station: 4,
    result: 'In the proposed programme, this would lead to the Makers\' Bench — a scheduled, practitioner-led demonstration.' },
  { id: 'touch',  label: 'Feel the fibres', station: 2,
    result: 'In the proposed programme, this would lead to the Thread Table — fibre samples you can handle, with the three threads in print.' },
  { id: 'add',    label: 'Add a strand to a shared weave', station: 5,
    result: 'In the proposed programme, this would lead to the Collective Weave — weaving-inspired play, clearly labelled as not Al Sadu.' },
  { id: 'read',   label: 'Find out where the craft lives', station: 6,
    result: 'In the proposed programme, this would lead to the Exit Card — where Al Sadu is practised and where to learn more.' },
];

// ---------------- PROGRAMME IT ----------------
export const STATIONS = [
  { n: 1, frame: 'A', name: 'The Object Plinth', does: 'Encounter a documented concept, represented by a new illustration.', aim: 'Curiosity through sport.', cond: 'Never mistake concept art for an original sketch or a manufactured item.' },
  { n: 2, frame: 'B', name: 'The Thread Table', does: 'Read People / Practice / Place; optionally handle fibre samples.', aim: 'Connect image to knowledge.', cond: 'Source-backed text; verified, paid sourcing of materials.' },
  { n: 3, frame: 'C', name: 'The Practitioner Panel', does: 'Understand consent, fair attribution and the proposed contributor role.', aim: 'Make the people visible.', cond: 'No invented names, photos or testimonies.' },
  { n: 4, frame: 'D', name: 'The Makers\' Bench', does: 'Optional practitioner-led demonstration.', aim: 'Encounter skill directly — only if agreed.', cond: 'Only if an actual paid practitioner agrees.', optional: true },
  { n: 5, frame: 'D', name: 'The Collective Weave', does: 'Optional weaving-inspired shared interaction.', aim: 'Take part without claiming to learn Al Sadu.', cond: 'Explicitly not Al Sadu training.', optional: true },
  { n: 6, frame: 'D', name: 'Exit Card', does: 'Further reading and one optional open question.', aim: 'Continue learning after leaving.', cond: 'No mandatory data collection.' },
];

export const PROGRAMME = {
  thesis: 'A pattern is not the craft. An activation that borrows Al Sadu\'s visual rhythm owes its audience an encounter with the people, practice and place it comes from — led by practitioners, built on cited sources, and short enough to fit inside a match day.',
  documented: [
    'Sports-object concepts with Al Sadu-inspired graphics: football, equestrian helmet, boxing glove, padel equipment, sports bags.',
    'Target audiences: young people, athletes, tournament participants.',
    'A colour palette and seasonal launch idea.',
    'Year of the original concept: awaiting confirmation.',
  ],
  proposed: [
    'The four-frame visitor micro-experience and the six-station journey.',
    'Practitioner-led sessions, credit and payment conditions.',
    'Run-of-show, staffing, accessibility, contingency, budget categories, KPIs and pilot protocol.',
  ],
  sourceChoices: [
    { k: 'Primary cultural source', v: 'The UNESCO Representative List record for Al Sadu — chosen because it is public, current, jointly submitted by the States concerned and checkable by any visitor.' },
    { k: 'Design source', v: 'My original Sadu in Motion concept deck (object list, audiences, palette). The brand it was addressed to is not named.' },
    { k: 'Source still needed', v: 'Practitioners themselves. Their account would take precedence over any written source before delivery.' },
    { k: 'Deliberately excluded', v: 'Third-party moodboard photography; symbolic readings of individual motifs; any invented artisan quote, photo or AI persona.' },
  ],
  audiences: [
    { a: 'Families with children', n: 'Tactile, quick, safe to touch; readable by a parent aloud.' },
    { a: 'Young fans (13–24)', n: 'Phone-first, no sign-up, nothing to download.' },
    { a: 'Visitors from abroad', n: 'Bilingual text; no assumed knowledge of the region.' },
    { a: 'Older visitors & people with disabilities', n: 'Seated, step-free, large print; no audio dependence.' },
  ],
  context: 'Hypothetical context: a generic shaded fan-plaza pavilion beside a sporting event. No venue, club, league or organiser is implied. Planning assumes a small pavilion footprint, a single entry and exit, and a peak crowd window around the main event moment.',
  runOfShow: [
    { t: 'Before doors', w: 1, kind: 'ops', what: 'Install; verify shade and routes; check source cards; brief practitioners; confirm consent and safety' },
    { t: 'Doors open', w: 2, kind: 'flow', what: 'Four-station self-paced route opens (1 → 2 → 3 → 6); optional activities stay closed until their gates pass' },
    { t: 'Before the key event moment', w: 1, kind: 'maker', what: 'If approved: Makers\' Bench session with a paid practitioner, with a rest buffer' },
    { t: 'Peak crowd window', w: 1, kind: 'peak', what: 'Consider busy-day mode: defer optional weave and bench; keep core context and access' },
    { t: 'Quiet window', w: 2, kind: 'quiet', what: 'Optional interaction; restock; protected practitioner break' },
    { t: 'Close', w: 1, kind: 'ops', what: 'Stop participation; debrief contributors; record incidents; feedback only with consent' },
  ],

  staffing: [
    { r: 'Al Sadu practitioner (paid)', d: 'Leads any authentic demonstration, co-approves portrayal, and decides whether images or stories may be shared.' },
    { r: 'Heritage interpreter', d: 'Facilitates People / Practice / Place and checks visitor understanding in Arabic and English.' },
    { r: 'Visitor host', d: 'Welcome, queue support, seated and step-free options, print alternatives.' },
    { r: 'Programme lead (the role I propose to take)', d: 'Schedule, stakeholder coordination, decisions on the day, incident log, contributor debrief.' },
    { r: 'Venue safety liaison', d: 'Site assessment, weather threshold, emergency routes and crowd permissions.' },
  ],
  staffingNote: 'Proposed roles — nobody has been engaged.',
  gates: [
    { k: 'No craft consent', v: 'No paid practitioner review or approval → the Makers\' Bench stays closed and no first-person stories are displayed.' },
    { k: 'Unsafe or inaccessible site', v: 'No shade, safe storage or step-free route → postpone rather than run a compromised experience.' },
    { k: 'Crowd or weather risk', v: 'High congestion, heat or wind → pause touch elements, offer the printed short route, or suspend operations.' },
  ],
  gatesNote: 'Proposed contingency logic. No real venue assessment has taken place.',

  access: [
    { g: 'Visitors', items: [
      'No audio required; all content readable on screen and in print.',
      'Step-free route and seated option at every station.',
      'Large-print card; high-contrast type; works with screen readers.',
      'A viewing-only route for anyone who prefers not to touch or queue.',
    ] },
    { g: 'Practitioners', items: [
      'Shaded, seated work area separated from the crowd line.',
      'Scheduled rest during the low-traffic window; water and prayer time protected.',
      'Right to decline photography; privacy screen available.',
      'Transport and setup of looms handled by the programme team.',
    ] },
  ],
  partners: [
    'Al Sadu practitioners and craft associations',
    'A heritage education body to review interpretive text',
    'An event operator for site, security and crowd management',
  ],
  capacity: [
    'Micro-experience is self-paced on phone or printed card; it adds no queue on its own.',
    'Thread Table planned for small groups at a time, so the interpreter can talk to everyone.',
    'One-way flow: entry → stations 1–3 → optional 4/5 → exit card; Makers\' Bench seating off the main line.',
    'These are planning assumptions to be tested in a pilot — not validated capacity figures.',
  ],
  contingency: [
    { r: 'Practitioner unavailable', m: 'The Makers\' Bench would close, with a sign saying so. No recording or persona would replace her.' },
    { r: 'Heat or wind', m: 'Move to printed cards in the shaded zone; secure fibre samples.' },
    { r: 'Crowding at the peak window', m: 'Switch to busy-day adaptation (below).' },
    { r: 'Phone or network failure', m: 'Every frame exists as a printed card; nothing depends on connectivity.' },
  ],
  ethics: [
    'Photography of visitors and practitioners only with consent.',
    'The Collective Weave is never sold, gifted as craft, or labelled Al Sadu.',
    'Concept sports objects stay concept art; no protective-equipment claims.',
    'Interpretive text reviewed by practitioners before any public use.',
  ],
  materials: [
    'Fibre samples: sourced from, and paid to, the participating practitioners or a craft association.',
    'Collective Weave: commercially available wool, labelled as not Al Sadu.',
    'Cards and signage: printed locally on recyclable stock, in Arabic and English.',
  ],
  evaluation: [
    'Before and after: “What do you already associate with Al Sadu?” then “What did you learn beyond the motif?”',
    'One open question: “What part was confusing?”',
    'Facilitator observation: where visitors hesitate, skip or ask for help.',
  ],
  budget: [
    'Craft practitioners — preparation, paid expertise, travel, attendance and review',
    'Heritage interpretation — research, source verification, bilingual copy and cultural review',
    'Site and safety — shading, seating, loom handling, safe barriers, security and permits',
    'Accessible materials — large print, clear signage, seated option and step-free layout',
    'Interaction materials — approved fibre samples, a simple shared frame, consumables and safe storage',
    'Operations — staffing, queue support, transport, setup and strike',
    'Evaluation — consent materials, print forms, feedback capture and a revision report',
  ],

  budgetNote: 'Cost categories only. No estimate, quotation, sponsor, funding or procurement has been obtained.',
  kpis: [
    { k: 'Learning', v: 'Share of exit respondents who can name who practises Al Sadu or where it is practised.' },
    { k: 'Depth', v: 'Visitors who open at least two of the three threads.' },
    { k: 'Engagement', v: 'Participation in Makers\' Bench sessions; dwell at the Thread Table.' },
    { k: 'Fairness', v: 'Practitioner income and practitioner satisfaction at debrief.' },
    { k: 'Access', v: 'Completion of the viewing-only route; accessibility issues logged and resolved.' },
  ],
  kpiNote: 'Proposed measures. No data has been collected.',
};

// ---------------- OPERATIONAL DECISION ----------------
export const OPS = {
  title: 'Operational decision: Standard encounter or busy-day adaptation?',
  lede: 'The peak crowd window compresses the time a visitor has. What changes — and what must not?',
  label: 'Hypothetical decision illustration — not field-tested operations.',
  modes: {
    standard: 'Standard encounter',
    busy: 'Busy-day adaptation',
  },
  rows: [
    { k: 'Visitor flow',
      standard: 'Stations 1 → 2 → 3, then optional 4 and 5, then exit card.',
      busy: 'Stations 1 → 2 → 3 → exit card. Stations 4–5 move to the next low-traffic window.',
      changed: true },
    { k: 'Creative exercise',
      standard: 'Add a strand to the Collective Weave.',
      busy: 'Simplified: touch one fibre sample and pick one of the three threads to take away on the exit card.',
      changed: true },
    { k: 'Cultural context',
      standard: 'All three threads, with source line.',
      busy: 'All three threads, with source line — unchanged.',
      changed: false },
    { k: 'Practitioner attribution',
      standard: 'Named with consent at the Practitioner Panel and Makers\' Bench.',
      busy: 'Unchanged. The panel stays visible even when the bench pauses.',
      changed: false },
    { k: 'Viewing-only route',
      standard: 'Available on request.',
      busy: 'Signposted at entry as a separate lane, with printed cards.',
      changed: true },
    { k: 'Staffing',
      standard: 'Interpreter at the Thread Table; host at entry; practitioner at the bench.',
      busy: 'Host moves to queue management; practitioner rests rather than demonstrating to a crowd.',
      changed: true },
    { k: 'Queue assumption',
      standard: 'Visitors arrive spread out; no formal queue.',
      busy: 'Short queue expected at the Thread Table; the phone version is offered to people waiting.',
      changed: true },
  ],
  principle: 'The rule behind the decision: when time shrinks, cut the activity, never the context or the credit.',
  kept: 'Kept',
  changed: 'Changed',
};

// ---------------- PILOT ----------------
export const PILOT = {
  title: 'Test the experience',
  status: 'Pilot not conducted',
  statusNote: 'Results will appear here only after real, dated sessions. Individual responses stay private.',
  steps: [
    { t: 'Recruit', d: '5–8 adult volunteers who have not seen the project; mix of Arabic and English readers; at least one person who uses assistive technology.' },
    { t: 'Consent', d: 'Explain the purpose; no recording of faces; notes kept without names; right to stop at any time.' },
    { t: 'Before', d: 'Ask: “What do you already associate with Al Sadu?”' },
    { t: 'Task', d: '“Go through the experience on this phone as you would at an event.” No help unless asked.' },
    { t: 'Observe', d: 'Record unassisted completion, which threads were opened, where they hesitated or asked.' },
    { t: 'After', d: 'Ask: “What did you learn beyond the motif?” and “What was confusing?”' },
    { t: 'Revise', d: 'Log each change with the observation that caused it, then re-test.' },
  ],
  sheet: ['Participant code', 'Language', 'Completed unassisted?', 'Threads opened', 'Points of confusion', 'Before / after answers', 'Revision made'],
  sheetTitle: 'Observation sheet (empty template)',
  empty: 'No observations recorded.',
};

// ---------------- VERIFY IT ----------------
export const CATS = {
  original: { label: 'Original documented work', note: 'In Retaj\'s original concept deck' },
  proposed: { label: '2026 proposed extension', note: 'Written for this portfolio; not delivered' },
  external: { label: 'External heritage reference', note: 'Published source, cited' },
  pending:  { label: 'Awaiting confirmation', note: 'Not yet verified; not relied on' },
};

export const CLAIMS = [
  { c: 'Retaj\'s original concept places Al Sadu-inspired patterns on sports objects, including a football.', cat: 'original', where: 'A', src: 'Sadu in Motion deck, p.4 (product list) and p.13 (role: originator)' },
  { c: 'The football illustration in Frame A was newly drawn for this Lab in 2026; it is not artwork from the original deck.', cat: 'proposed', where: 'A', src: 'Created for the portfolio; the deck shows no football artwork of its own (p.4 uses placeholder images)' },
  { c: 'No product was manufactured; the helmet and glove are surface-treatment studies, not certified protective equipment.', cat: 'original', where: 'A', src: 'The deck presents five concept categories only; no production, testing or certification evidence exists' },
  { c: 'No brand collaboration, submission, sponsorship or athlete involvement.', cat: 'original', where: 'A', src: 'The deck\'s campaign ideas are aspirations; no relationship is evidenced' },
  { c: 'Year of the original concept.', cat: 'pending', where: 'A', src: 'Not stated in the deck' },
  { c: 'Older Bedouin women master weavers are the primary bearers; skills pass mostly within households.', cat: 'external', where: 'B', src: 'UNESCO RL (file 02158)', url: true },
  { c: 'Woven on a ground loom from local natural fibres; finer yarn gives a more delicate pattern.', cat: 'external', where: 'B', src: 'UNESCO RL (file 02158)', url: true },
  { c: 'Practised in Saudi Arabia, Kuwait and Qatar; designs described as reflecting the desert.', cat: 'external', where: 'B', src: 'UNESCO RL (file 02158)', url: true },
  { c: 'Original inscription 2020 (Saudi Arabia, Kuwait); extended inscription 2025 with Qatar (file 02158).', cat: 'external', where: 'B', src: 'UNESCO decisions 15.COM 8.B.4 (2020) · 20.COM 7.B.54 (2025)', url: true },
  { c: '“Why it matters” lines under each thread.', cat: 'proposed', where: 'B', src: 'Retaj\'s interpretation, labelled as such on screen' },
  { c: 'Practitioners lead, are credited with consent and are paid.', cat: 'proposed', where: 'C', src: 'Programme condition, not an existing agreement' },
  { c: 'No practitioner has been consulted.', cat: 'pending', where: 'C', src: 'Stated openly; to be done before any delivery' },
  { c: 'Six-station journey, run-of-show, staffing, readiness gates and budget categories.', cat: 'proposed', where: 'D', src: 'Programme Design Sheet, written for this portfolio, 2026' },
  { c: 'Fan plaza context.', cat: 'proposed', where: 'D', src: 'Hypothetical; no venue or organiser involved' },
  { c: '60–90 second encounter.', cat: 'pending', where: 'A', src: 'Design target only; to be checked in the pilot' },
  { c: 'Pilot results.', cat: 'pending', where: 'D', src: 'Pilot not conducted' },
];

export const DECISIONS = [
  { q: 'Why go beyond ornamental motifs?',
    alt: 'Print the pattern on merchandise and let it speak for itself.',
    why: 'The UNESCO record locates the value of Al Sadu in its people, skill and place. A motif without them is decoration — and can mislead visitors into thinking they have met the craft.',
    cost: 'More text and staffing than a merchandise stand.' },
  { q: 'Why practitioner leadership instead of an AI-guided artisan persona?',
    alt: 'A friendly synthetic “weaver” voice that answers questions.',
    why: 'An invented artisan speaks for real people without their consent and fills gaps with plausible fiction. The knowledge is held by living practitioners; the programme should pay them to share it, or stay silent where they have not.',
    cost: 'Depends on scheduling real people; the bench closes if they cannot attend.' },
  { q: 'Why a low-friction mobile encounter instead of AR?',
    alt: 'An AR scene that animates the pattern around the visitor.',
    why: 'In a crowded plaza, AR adds a download, battery drain, glare and an accessibility barrier — and spectacle that competes with the content. Four short frames work on any phone and on paper.',
    cost: 'Less novelty; must earn attention through clarity.' },
  { q: 'Why keep a space for practitioner words empty?',
    alt: 'Write a representative quote to make the frame feel complete.',
    why: 'A written-for-them quote would be a fabrication. The empty space is itself an honest statement of what the project still needs.',
    cost: 'The frame feels less finished.' },
  { q: 'Why cut activity, not context, on a busy day?',
    alt: 'Skip the threads and keep the hands-on weave because it is popular.',
    why: 'The hands-on weave is the least specific to Al Sadu; the three threads and the credit are what make the experience truthful.',
    cost: 'Some visitors miss the most playful part.' },
];

export const WITHHELD = [
  'Full source decks are not published; only selected, cited facts.',
  'The brand the original deck was addressed to is not named; no collaboration is implied.',
  'No venue, club, athlete, institution or programme is named or implied as a partner.',
  'No personal data of any person is shown.',
];

// SADU IN MOTION → THE MISSING THREAD · V7 (27 Nov 2026)
// Sources, in priority order: SADU_IN_MOTION package 01_PROJECT_MASTER_BRIEF > 02_PORTFOLIO_CONTENT_V1 > the three 2026 PDFs
// (/public/docs/sadu-in-motion/, byte-identical) > 06_VISUAL_CONTENT_SPEC.
// Two layers, never blended:
//   ORIGINAL (date unconfirmed): Retaj's independent 14-slide concept — five sports-object categories (p.4), audiences (p.5),
//   palette (p.9), campaign ideas (p.11), originator role (p.13). No product made, certified, submitted or partnered.
//   PROPOSED 2026: The Missing Thread — curatorial brief, six stations, operations, ethics, pilot design. Not delivered/tested.
// Stations, staffing, gates and budget categories are rendered from content/lab.mjs so the case page and the Lab cannot drift.

// Palette transcribed from the original deck (p.9). Documented evidence; used for graphics.
export const saduPalette = ['#EE303A', '#60361E', '#F7934C', '#961A2D', '#1E101E', '#B5BDA6'];

// The five original concept categories (deck p.4) — categories, not products.
export const saduObjects = [
  { name: 'Football', note: 'Concept category documented in the original deck.' },
  { name: 'Equestrian helmet', note: 'Surface-treatment study only; no protective-equipment certification.' },
  { name: 'Boxing glove', note: 'Surface-treatment study only; not a manufactured or tested glove.' },
  { name: 'Padel equipment', note: 'Concept category, not a commercial product line.' },
  { name: 'Sports bag', note: 'Concept category, not a manufactured or stocked item.' },
];

export const saduThreads = [
  { k: 'People', body: 'Al Sadu is a living weaving tradition associated with women weavers in Bedouin communities. A contemporary display should not replace practitioners\' knowledge with a decorative pattern or a fictional spokesperson.' },
  { k: 'Practice', body: 'The craft is made through embodied techniques and materials, including weaving on a ground loom. Reproducing a geometric rhythm in a print does not reproduce that skill.' },
  { k: 'Place', body: 'Its living context is linked with communities and environments in Saudi Arabia, Kuwait and Qatar. The place of an original practice should remain visible even when it is interpreted in a new sporting setting.' },
];

// The four digital frames already built in the Lab (content/lab.mjs FRAMES A–D).
export const saduFrames = [
  { id: 'A', t: 'The Object', d: 'A newly created illustration, explicitly labelled as an illustration.' },
  { id: 'B', t: 'Three Threads', d: 'Source-backed People / Practice / Place reference cards.' },
  { id: 'C', t: 'The Missing Thread', d: 'A space for practitioner voice — intentionally empty until a real person has agreed to participate.' },
  { id: 'D', t: 'Choose a Thread', d: 'Explore possible on-site routes. No booking, production or event attendance takes place.' },
];

export const saduLedger = [
  { cat: 'original', k: 'Original concept', v: 'Five sports-product categories, audiences and visual direction, recorded in my deck.' },
  { cat: 'external', k: 'External cultural source', v: 'The UNESCO Al Sadu record and UNESCO\'s ethical principles — references, not partners or endorsements.' },
  { cat: 'proposed', k: 'New 2026 design work', v: 'Curatorial brief, programme sheet, operation and accessibility plan, and the digital Lab.' },
  { cat: 'pending', k: 'Not yet verified', v: 'Motif readings, practitioner review, venue approvals, quotations, pilot and engagement outcomes.' },
];

// Ethics & Pilot Framework p.3 — measures with their honest current status.
export const saduMeasures = [
  { k: 'Understanding', v: 'Visitor describes People, Practice or Place after the encounter.', s: 'No data' },
  { k: 'Source engagement', v: 'Number of People / Practice / Place cards opened.', s: 'No data' },
  { k: 'Access', v: 'Viewing-only route completion and accessibility barriers.', s: 'Not tested' },
  { k: 'Choice', v: 'Optional station selected; points of confusion.', s: 'Not tested' },
  { k: 'Practitioner fairness', v: 'Post-session debrief, consent retained and actual pay records.', s: 'No practitioner engaged' },
];

export const saduDocs = {
  dir: 'docs/sadu-in-motion/',
  items: [
    { file: 'SADU_IN_MOTION_Curatorial_Brief.pdf', title: 'Curatorial Brief — The Missing Thread',
      status: 'Proposed 2026 portfolio document · not commissioned or implemented',
      body: 'A source-based interpretive thesis, visitor promise, practitioner safeguards and attribution rules.' },
    { file: 'SADU_IN_MOTION_Programme_Design_Sheet.pdf', title: 'Programme Design Sheet — Six Stations & Operations',
      status: 'Proposed planning model · not a scheduled event',
      body: 'The six-station design, the operational decisions behind it, staffing assumptions, access routes and budget categories.' },
    { file: 'SADU_IN_MOTION_Ethics_and_Pilot_Framework.pdf', title: 'Ethics & Pilot Framework',
      status: 'Designed 2026 · not tested or approved by a venue',
      body: 'A consent-first pathway for practitioner review, an optional research pilot and evaluation instruments — with no recorded findings.' },
  ],
};

export default {
  slug: 'sadu-in-motion',
  order: 3,
  featured: true,
  strand: 'interpret',
  name: 'Sadu in Motion',
  subname: 'Independent design concept · Cultural programme extension',
  headline: 'One craft. Many arenas.',
  deck: 'A sports-object concept inspired by Al Sadu became a question about what it means to introduce a living craft to a new audience.',
  statusLine: 'Original concept documented. 2026 extension designed — not delivered, commissioned or tested. Date of the original concept not confirmed.',
  pageTitle: 'Sadu in Motion / The Missing Thread',
  metaDescription: 'Sadu in Motion: Retaj Alrasheed\'s independent Al Sadu-inspired sports design concept, re-examined as The Missing Thread — a 2026 proposed cultural experience bringing people, practice and place back into focus. Original concept documented; extension proposed, not delivered.',
  insight: 'The most important thread isn\'t on the object. It\'s the one that connects the visitor to the people who know how it is made.',
  summary: 'An independent Al Sadu-inspired sports design concept re-examined as a 2026 proposed cultural experience — bringing people, practice and place back into focus. Original concept documented; proposed extension, not delivered.',
  status: 'independent',
  statusExtra: 'proposed',
  tags: ['interpretation', 'crafts', 'experiences', 'programming'],
  meta: {
    type: 'Independent design concept + proposed cultural programme extension',
    year: null,
    hideYear: true,
    area: 'Cultural Heritage · Sport · Participation',
    role: 'Concept Originator & Creative Developer (original idea); Curatorial & Programme Design (2026 proposed extension)',
    roleVerified: true,
    context: 'Self-initiated. Not commissioned by, submitted to or endorsed by any brand, venue or organisation.',
    collaborators: 'Independent — no collaborator, brand or partner',
  },
  glance: {
    decision: 'Treat the pattern as an entry point, not the craft: move from decorating sports objects to an encounter with the people, practice and place behind Al Sadu.',
    produced: 'Original: an independent concept deck (five object categories, audiences, palette, campaign ideas). 2026: a curatorial brief, a programme design sheet, an ethics and pilot framework, and the digital Lab.',
    validate: 'The original concept\'s date, practitioner review and consent, a venue, costs, and a small consenting pilot. Nothing has been delivered or measured.',
  },
  layers: {
    original: 'Original independent concept · date unconfirmed',
    retrospective: 'Retrospective — 2026 reflection',
    external: 'External source — UNESCO, cited',
    proposed: 'Proposed 2026 extension — not delivered',
    ledger: 'Evidence ledger',
    documents: 'New 2026 portfolio documents',
  },
  palette: { accent: '#961A2D', tint: '#F2E9E1', ink: '#1E101E', onAccent: '#FEFCF7' },
  cover: { kind: 'native', name: 'sadu' },
  docs: saduDocs,
  sections: [
    {
      id: 'object',
      layer: 'original',
      kicker: '01 — The object',
      title: 'What happens when a familiar sports object carries an unfamiliar visual language?',
      blocks: [
        { t: 'p', text: 'I started Sadu in Motion as an independent design exploration. The proposal imagined Al Sadu-inspired patterns across five sports-object categories: a football, equestrian helmet, boxing glove, padel equipment and sports bags. It addressed young people, athletes and tournament participants, with a palette, reference moodboard and ideas for a sports-season campaign.' },
        { t: 'module', name: 'sadu-objects' },
        { t: 'module', name: 'sadu-palette' },
        { t: 'caption', text: 'Original source: an independent 14-slide proposal. It demonstrates categories and direction — not manufacture, certified product design or sales. Its moodboard photographs and placeholder images belong to others and are not reproduced.' },
      ],
    },
    {
      id: 'limit',
      layer: 'retrospective',
      kicker: '02 — The limit',
      title: 'A pattern can travel further than its story.',
      blocks: [
        { t: 'module', name: 'sadu-pivot' },
        { t: 'p', text: 'The first version made the visual relationship between craft and sport clear. Reviewing it later raised a more difficult question: a graphic can show inspiration, yet leave the maker, technique and cultural setting invisible.' },
        { t: 'p', text: 'That changed the project from a design collection into a curatorial proposition. Rather than asking only what Al Sadu could contribute to sport, I began asking what a sporting event could make possible for people encountering Al Sadu for the first time.' },
        { t: 'caption', text: 'This is my current reflection on the older concept, not a measured audience finding or a quote from the original presentation.' },
      ],
    },
    {
      id: 'heritage',
      layer: 'external',
      kicker: '03 — The heritage',
      title: 'Three threads to bring back into view.',
      blocks: [
        { t: 'module', name: 'sadu-threads' },
        { t: 'sources', label: 'External sources — cited as references, not partners or endorsements', items: [
          { label: 'UNESCO — Traditional weaving of Al Sadu, Representative List file 02158 (extended inscription, 2025)', url: 'https://ich.unesco.org/en/RL/traditional-weaving-of-al-sadu-02158' },
          { label: 'UNESCO — Decision 20.COM 7.B.54 (2025 extension, with Qatar)', url: 'https://ich.unesco.org/en/decisions/20.COM/7.B.54' },
          { label: 'UNESCO — Decision 15.COM 8.B.4 (original inscription, Saudi Arabia and Kuwait, 2020)', url: 'https://ich.unesco.org/en/decisions/15.COM/8.B.4' },
        ] },
        { t: 'caption', text: 'Carefully condensed interpretations of a published source. Meanings of individual motifs are not assigned without practitioner or scholarly verification.' },
      ],
    },
    {
      id: 'missing-thread',
      layer: 'proposed',
      kicker: '04 — The proposed extension · Experience it',
      title: 'The Missing Thread: the people behind the pattern.',
      blocks: [
        { t: 'lead', text: 'Imagine a small cultural pavilion at a generic sports event. Visitors first notice a sports-object illustration. Then they meet three lines of evidence: who practises the craft, how it is made and where it lives.' },
        { t: 'p', text: 'A physical demonstration would be led by participating practitioners only after they have agreed to how their work is presented and how they are compensated. The objective is modest and specific: leave knowing more than the appearance of a motif.' },
        { t: 'note', tone: 'proposed', text: 'Hypothetical setting only. No venue, organiser, practitioner, sports brand or cultural institution has agreed to host this proposal.' },
        { t: 'module', name: 'sadu-frames' },
      ],
    },
    {
      id: 'programme',
      layer: 'proposed',
      kicker: '05 — Programme it',
      title: 'A six-station route, not a finished exhibition.',
      blocks: [
        { t: 'module', name: 'sadu-stations' },
      ],
    },
    {
      id: 'backstage',
      layer: 'proposed',
      kicker: '06 — Behind the experience',
      title: 'The quiet decisions are cultural decisions too.',
      blocks: [
        { t: 'p', text: 'A programme proposal needs more than compelling imagery. In my 2026 extension, I considered the practical conditions that would decide whether the concept should open at all.' },
        { t: 'module', name: 'sadu-backstage' },
      ],
    },
    {
      id: 'verify',
      layer: 'ledger',
      kicker: '07 — Verify it',
      title: 'The difference between evidence and intention should be visible.',
      blocks: [
        { t: 'module', name: 'sadu-ledger' },
        { t: 'note', tone: 'integrity', text: 'Cultural care: the project must not substitute illustrated objects for practitioners, or present a group activity as authentic Al Sadu weaving. Practitioner involvement, permission and compensation would be prerequisites of any real delivery.' },
      ],
    },
    {
      id: 'success',
      layer: 'proposed',
      kicker: '08 — What would success mean?',
      title: 'Measure understanding, not just footfall.',
      blocks: [
        { t: 'p', text: 'The proposed evaluation asks whether a visitor can identify a person, a practice or a place behind the visual pattern; whether they can use the no-touch route; and whether contributing practitioners feel accurately represented and fairly treated.' },
        { t: 'module', name: 'sadu-measures' },
        { t: 'p', text: 'A small voluntary pilot with 5–8 adults is proposed before any public activation. None has taken place, and there are no reported results or measured audience impacts.' },
      ],
    },
    {
      id: 'documents',
      layer: 'documents',
      kicker: '09 — Documents',
      title: 'The full planning, created in 2026.',
      blocks: [
        { t: 'p', text: 'Written for this portfolio in November 2026. They are proposal documents — not historical deliverables, commissions or reports of a delivered event.' },
        { t: 'module', name: 'project-docs' },
      ],
    },
    {
      id: 'reflection',
      layer: 'retrospective',
      kicker: '10 — Reflection',
      title: 'Not every heritage-inspired pattern is heritage interpretation.',
      blocks: [
        { t: 'p', text: 'The initial design exploration helped me connect two fields that rarely share the same object. Revisiting it taught me to ask whose knowledge is being represented, who benefits from that representation, and how a visitor might understand the making rather than simply the motif. The next responsible step would be practitioner consultation and a small pilot — not an announcement of a public programme.' },
        { t: 'statement', lines: ['The most important thread isn\'t on the object.', 'It\'s the one that connects the visitor to the people who know how it is made.'] },
      ],
    },
  ],
};

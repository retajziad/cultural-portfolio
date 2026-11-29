// BEIT AL THAQAFA — SAUDI FASHION WORKSHOP · V6 (27 Nov 2026)
// Sources, in priority order: 01_PROJECT_MASTER_BRIEF.md > 02_PORTFOLIO_CONTENT_APPROVED_DRAFT.md > the three 2026 PDFs
// in /public/docs/beit-al-thaqafa/ (byte-identical to the supplied files).
// Historical facts rest on Retaj's first-hand account and CV: she researched, curated, structured, prepared visual
// storytelling materials and personally facilitated a public workshop at Beit Al Thaqafa, Al Jouf.
// NOT DOCUMENTED, so never shown: date/year, duration, attendance, photos, slides, original agenda, garments or regions
// covered, feedback. The SEE / KNOW / ASK method, the 60-minute agenda and the evaluation approach are 2026 PROPOSALS.

export const workshopProcess = [
  { k: 'Research', body: 'Explore sources on Saudi fashion and regional identity.' },
  { k: 'Select', body: 'Choose references suited to public interpretation.' },
  { k: 'Structure', body: 'Sequence ideas into an understandable session.' },
  { k: 'Visualize', body: 'Prepare supporting content for a live audience.' },
  { k: 'Deliver', body: 'Present the workshop and communicate directly with participants.' },
];

// SEE / KNOW / ASK — the guardrails come from the Cultural Content & Interpretation Brief (p.3).
export const workshopSKA = [
  { k: 'SEE', q: 'What can we actually observe?', body: 'A material, seam, colour, cut or making detail.', guard: 'Describe only observable details such as form, texture or construction.' },
  { k: 'KNOW', q: 'What information is supported by a named source or practitioner?', body: 'Regional attribution, maker knowledge, dates and occasions — with the source named.', guard: 'Distinguish regional attribution and maker knowledge from inference.' },
  { k: 'ASK', q: 'Which part of the garment\'s story still needs verification?', body: 'What is unknown, or needs community expertise.', guard: 'Name uncertainty; do not invent symbolism or universal meaning.' },
];

// Practice statements written for this portfolio. They describe no real garment and make no regional claim.
export const workshopPractice = [
  { s: 'The sleeves are long and wide.', a: 'SEE', why: 'You can check this by looking. It describes form, not meaning.' },
  { s: 'The neckline is edged with embroidery in a contrasting colour.', a: 'SEE', why: 'An observable making detail — still no claim about where or why.' },
  { s: 'This piece comes from a particular region and decade.', a: 'KNOW', why: 'A regional and dated attribution is only acceptable when a named source or maker supports it.' },
  { s: 'This is the garment worn for a particular occasion.', a: 'KNOW', why: 'Occasion is cultural information: it needs a source, a practitioner or community knowledge.' },
  { s: 'The pattern stands for protection.', a: 'ASK', why: 'Symbolism should never be assumed from appearance. Ask a practitioner or find a source first.' },
  { s: 'What would the maker call this technique?', a: 'ASK', why: 'An open question for people who hold the knowledge — the right place to end.' },
];

// Proposed 60-minute repeat session (Proposed Repeat Session Plan p.2). NOT the historical agenda.
export const workshopAgenda = [
  { t: '00–05', min: 5, moment: 'Opening question', action: 'Invite a response to “What can a garment tell us about a place?” No right-answer framing.' },
  { t: '05–15', min: 10, moment: 'Context and cultural care', action: 'Introduce the diversity of regions, contexts and makers; explain source-based interpretation.' },
  { t: '15–30', min: 15, moment: 'Source-led garment interpretation', action: 'Examine one rights-cleared visual and model SEE / KNOW / ASK aloud.' },
  { t: '30–45', min: 15, moment: 'Group interpretation cards', action: 'Pairs or individuals describe visible details, cite an available reference and write one question.' },
  { t: '45–55', min: 10, moment: 'Discussion and shared learning', action: 'Invite optional responses, acknowledge difference and correct unsupported claims.' },
  { t: '55–60', min: 5, moment: 'Optional exit reflection', action: 'An anonymous one-minute question: “What would you investigate next?”' },
];

export const workshopDocs = {
  dir: 'docs/beit-al-thaqafa/',
  items: [
    { file: 'BEIT_AL_THAQAFA_Cultural_Content_and_Interpretation_Brief.pdf', title: 'Cultural Content & Interpretation Brief',
      status: 'New 2026 document · retrospective + proposal',
      body: 'A retrospective explanation plus proposed curatorial principles. Not the original workshop briefing document.' },
    { file: 'BEIT_AL_THAQAFA_Proposed_Repeat_Session_Plan.pdf', title: 'Proposed Repeat Session Plan',
      status: 'New 2026 document · proposed, not delivered',
      body: 'A newly designed 60-minute format. Not the historical agenda, and not evidence of a second delivered event.' },
    { file: 'BEIT_AL_THAQAFA_Reflection_and_Evidence_Framework.pdf', title: 'Reflection & Evidence Framework',
      status: 'New 2026 document · retrospective + proposed evaluation',
      body: 'Documented limits plus an optional evaluation approach for a future pilot. No results — no dataset exists.' },
  ],
};

export default {
  slug: 'beit-al-thaqafa-saudi-fashion',
  order: 1,
  featured: true,
  strand: 'activate',
  name: 'Saudi Fashion Workshop',
  subname: 'Delivered cultural workshop · Saudi fashion',
  headline: 'The Stories We Wear',
  heroSub: 'Bringing Saudi fashion heritage into a public conversation about regional identity and contemporary expression.',
  statusLine: 'Delivered public workshop. Historical date and participant figures are not shown because they have not been verified.',
  pageTitle: 'The Stories We Wear — Saudi Fashion Workshop',
  metaDescription: 'Delivered public workshop on Saudi fashion and regional identity at Beit Al Thaqafa, Al Jouf. Retaj Alrasheed, Workshop Facilitator: research, cultural content development and delivery. Plus a separately labelled, proposed 2026 repeat format.',
  insight: 'The garment is a starting point for questions — not, by itself, evidence for a cultural claim.',
  summary: 'The Stories We Wear — a delivered public workshop at Beit Al Thaqafa, Al Jouf. I researched, structured and presented it, on Saudi regional fashion and identity. Includes a separately labelled 2026 proposal for a more participatory repeat format.',
  status: 'delivered',
  statusExtra: 'proposed',
  tags: ['programming', 'interpretation', 'crafts'],
  meta: {
    type: 'Delivered cultural workshop',
    year: null,
    hideYear: true,           // no date is documented; the row is omitted rather than filled with a placeholder
    area: 'Cultural Programming · Fashion Heritage',
    role: 'Workshop Facilitator — Saudi Fashion: research, cultural content development and delivery',
    roleVerified: true,
    context: 'Beit Al Thaqafa (host venue), Al Jouf, Saudi Arabia',
    collaborators: null,
    hideCollaborators: true,  // collaborators are not documented either way
  },
  glance: {
    decision: 'Turn research into a public conversation about dress — without reducing the Kingdom\'s distinct regional identities to a single look.',
    produced: 'A delivered public workshop at Beit Al Thaqafa, Al Jouf: my research, selected references, session structure, visual storytelling materials and live facilitation.',
    validate: 'The 2026 repeat format, its SEE / KNOW / ASK method and its evaluation approach are proposals. None has been scheduled, staffed or tested.',
  },
  layers: {
    delivered: 'Delivered — original workshop',
    retrospective: 'Retrospective — 2026 portfolio analysis',
    proposed: 'Proposed 2026 — not delivered',
    documents: 'New 2026 portfolio materials',
  },
  palette: { accent: '#27334A', tint: '#E7E3DA', ink: '#181816', onAccent: '#FEFCF7' },
  cover: { kind: 'native', name: 'workshop' },
  sections: [
    {
      id: 'question',
      layer: 'delivered',
      layerLabel: 'Delivered workshop — editorial context',
      kicker: '01 — The cultural question',
      title: 'What can clothing tell us about where we come from?',
      blocks: [
        { t: 'lead', text: 'Dress is more than a visual reference. It can open questions about place, materials, skills, occasion and change.' },
        { t: 'p', text: 'For a public workshop on Saudi fashion, the challenge was to turn cultural references into a story people could follow — without reducing the country\'s distinct regional identities to a single look.' },
        { t: 'caption', text: 'This is the editorial framing of the case study, not a word-for-word statement from the original workshop.' },
      ],
    },
    {
      id: 'contribution',
      layer: 'delivered',
      kicker: '02 — My contribution',
      title: 'From research to a room full of people.',
      blocks: [
        { t: 'p', text: 'I researched Saudi fashion and regional cultural references, selected material for the session, structured the workshop content and prepared visual storytelling materials. I then presented the workshop to a public cultural audience at Beit Al Thaqafa in Al Jouf.' },
        { t: 'module', name: 'workshop-roles' },
      ],
    },
    {
      id: 'process',
      layer: 'retrospective',
      kicker: '03 — How the work came together',
      title: 'Research → Select → Structure → Visualize → Deliver',
      blocks: [
        { t: 'module', name: 'workshop-process' },
        { t: 'caption', text: 'This diagram summarizes the activities described by the facilitator. It is not a reproduction of an original project schedule or workshop archive.' },
      ],
    },
    {
      id: 'experience',
      layer: 'delivered',
      kicker: '04 — The experience',
      title: 'A public cultural session — not a speculative activation.',
      blocks: [
        { t: 'lead', text: 'The workshop took place at Beit Al Thaqafa, Al Jouf. I personally facilitated the session, presenting research-led content on Saudi fashion and its relationship with regional identity and contemporary expression.' },
        { t: 'p', text: 'The original slide deck, exact session timing and audience feedback are not included in this portfolio at present. No attendance numbers or impact figures are claimed.' },
      ],
    },
    {
      id: 'matters',
      layer: 'retrospective',
      kicker: '05 — Why the work matters',
      title: 'Cultural content only matters when someone can engage with it.',
      blocks: [
        { t: 'p', text: 'This experience brought together three capabilities I want to keep developing: interpreting cultural research, creating a clear public narrative, and translating prepared material into a live encounter with an audience.' },
        { t: 'p', text: 'It also revealed a useful next question for future workshop design: how can an audience do more than listen — and leave better equipped to ask informed questions about heritage?' },
        { t: 'caption', text: 'This reflection is a 2026 retrospective interpretation, not a documented participant quote or measured workshop outcome.' },
      ],
    },
    {
      id: 'repeat',
      layer: 'proposed',
      kicker: '06 — A future repeat format',
      title: 'What Clothes Carry',
      blocks: [
        { t: 'lead', text: 'A research-led, participatory extension of the original workshop. Visitors would study clothing references in three steps.' },
        { t: 'module', name: 'workshop-ska' },
        { t: 'p', text: 'This format is designed to deepen interpretation without pretending the original workshop included these specific activities.' },
      ],
    },
    {
      id: 'journey',
      layer: 'proposed',
      kicker: '07 — Proposed repeat journey',
      title: '60-minute session — a planning exercise.',
      blocks: [
        { t: 'module', name: 'workshop-agenda' },
      ],
    },
    {
      id: 'care',
      layer: 'proposed',
      kicker: '08 — Cultural care',
      title: 'A beautiful garment is not the same as a documented story.',
      blocks: [
        { t: 'p', text: 'The proposed format emphasizes careful attribution: acknowledging regional differences, naming sources, avoiding unsupported meanings, seeking appropriate practitioner input and respecting image and participant permissions.' },
        { t: 'list', items: [
          'Use dated, reputable references for terminology and regional attribution.',
          'Do not infer the meaning of a motif from appearance alone.',
          'Distinguish historic garment use, contemporary styling and newly invented creative interpretation.',
          'Where feasible, invite practitioner review before publishing cultural interpretation as fact.',
          'Ask consent before using participant photos or quotes; offer anonymous feedback pathways.',
        ] },
        { t: 'sources', label: 'Further reading — possible research for a future repeat, not sources used in the original workshop', items: [
          { label: 'Saudi Press Agency (2023): King Abdulaziz Foundation publication on traditional fashion in the central region', url: 'https://spa.gov.sa/en/N1985357' },
          { label: 'Ministry of Culture: The State of Fashion in the Kingdom of Saudi Arabia 2023', url: 'https://www.moc.gov.sa/Modules/Pages/Publications/CulturalCommissionsPublications/The-state-of-fashion-in-the-kingdom-of-Saudi-Arabia-2023' },
        ] },
      ],
    },
    {
      id: 'documents',
      layer: 'documents',
      kicker: '09 — Documents',
      title: 'Three working documents, written in 2026.',
      blocks: [
        { t: 'p', text: 'Prepared for this portfolio in November 2026. None of them is an original workshop handout, briefing or report.' },
        { t: 'module', name: 'project-docs' },
      ],
    },
    {
      id: 'reflection',
      layer: 'retrospective',
      kicker: '10 — Reflection',
      title: 'From presenting culture to designing how it is encountered.',
      blocks: [
        { t: 'p', text: 'Delivering the workshop gave me direct experience turning cultural research into a public-facing learning session. If I revisit the format, I would introduce more structured participation and a simple method of capturing feedback — while keeping the cultural material grounded in sources and local knowledge.' },
        { t: 'statement', lines: ['The next step is not simply to show more.', 'It is to help people look more carefully.'] },
      ],
    },
  ],
};

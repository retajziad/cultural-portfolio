
// Six-step journey transcribed from the team deck p.9.
export const qansFlow = [
  { n: '01', title: 'Capture', actor: 'Field surveyor', body: 'The surveyor photographs the wall by phone with a reference card in frame, so true dimensions can be recovered.' },
  { n: '02', title: 'Check', actor: 'System', body: 'Image quality and clarity are checked; faces, vehicles, equipment and site metadata are blurred or removed for privacy.' },
  { n: '03', title: 'Detect & measure', actor: 'System', body: 'The image is analysed to locate damage, classify its type and measure its extent — with a confidence level shown for every result.', decision: false },
  { n: '04', title: 'Diagnose & suggest', actor: 'System', body: 'Damage is linked to likely causes — wall orientation, position, weather — and a treatment is suggested from a knowledge base built on conservation references.' },
  { n: '05', title: 'Review & approve', actor: 'Restoration specialist', body: 'The specialist accepts, corrects or rejects every result. Each edit is logged.', decision: true },
  { n: '06', title: 'Document & export', actor: 'Site manager', body: 'Approved results form a unified condition map with a bill of quantities, survey comparison over time and compliance reports.' },
];

export default {
  slug: 'qans',
  order: 7,
  featured: true,
  strand: 'interpret',
  name: 'QANS',
  subname: 'Earthen wall damage mapping · At-Turaif, Diriyah',
  headline: 'Reading the signs before heritage is lost.',
  insight: 'A crack photographed once is a fact. A crack photographed every visit is a story — and stories are what conservation decisions need.',
  summary: 'A heritage-tech prototype that helps conservation teams turn phone photographs of historic mud-brick walls into measured, specialist-approved damage maps, quantities and change over time.',
  status: 'prototype',
  tags: ['conservation', 'interpretation'],
  meta: {
    type: 'Heritage-tech prototype & conservation workflow',
    year: '2026',
    area: 'Heritage Conservation · Earthen Architecture',
    role: 'Team member — product, design narrative and multidisciplinary concept',
    roleVerified: false,
    context: 'Culture & Heritage track — challenge: monitoring and mapping damage on earthen walls',
    collaborators: 'Team QANS',
  },
  glance: {
    decision: 'Team principle: technology proposes, the specialist decides — nothing enters the record without human approval.',
    produced: 'A team solution deck, field-visit documentation and a working phone prototype.',
    validate: 'My exact role. Not deployed at any heritage site; no measured results.',
  },
  palette: { accent: '#3B2150', tint: '#F1E8DA', ink: '#1E1326', onAccent: '#FEFCF7' },
  cover: { kind: 'image', src: 'qans-cover', alt: 'QANS cover: a falcon\'s eye reflecting a mud-brick tower, with the QANS mark' },
  sections: [
    {
      id: 'why',
      kicker: '01 — Why earthen heritage',
      title: 'A district built of earth',
      blocks: [
        { t: 'lead', text: 'At-Turaif in Diriyah, inscribed on the UNESCO World Heritage List in 2010, is an outstanding example of Najdi mud-brick architecture. Earth is a living material: it responds to rain, sun and time, and its walls need constant observation.' },
        { t: 'p', text: 'The team\'s research identified three recurring problems: documentation effort repeats with every round of inspection; teams record condition in different ways, so results are hard to compare across years; and without consistent measurement, it is difficult to tell whether a crack is stable or worsening.' },
        { t: 'sources', items: [
          { label: 'UNESCO — At-Turaif District in ad-Dir\'iyah (1329)', url: 'https://whc.unesco.org/en/list/1329' },
        ] },
      ],
    },
    {
      id: 'field',
      kicker: '02 — Field research',
      title: 'Starting on site',
      blocks: [
        { t: 'figure', src: 'qans-field', wide: true, alt: 'Grid of field photographs: reference cards held against mud-brick walls, an inspection sheet, scaffolding and close-ups of cracks', cap: 'Field visit documentation by the QANS team: testing reference cards against walls without touching the historic fabric, and collecting evidence from several angles.' },
        { t: 'p', text: 'The team visited At-Turaif and other earthen sites, tested measurement cards in front of walls and documented a method that avoids touching the historic fabric. That fieldwork shaped every later decision about how a surveyor should photograph a wall.' },
      ],
    },
    {
      id: 'stewards',
      kicker: '03 — Stewardship actors',
      title: 'Three users, one system',
      blocks: [
        { t: 'cards', items: [
          { title: 'Field surveyor', meta: 'Documents', body: 'Photographs walls and captures site data with guided, consistent framing.' },
          { title: 'Restoration specialist', meta: 'Reviews & approves', body: 'Validates every detection, corrects measurements and decides on treatment.' },
          { title: 'Site manager', meta: 'Plans & prioritises', body: 'Sees condition across the whole site and plans maintenance by risk.' },
        ] },
      ],
    },
    {
      id: 'workflow',
      kicker: '04 — Preservation workflow',
      title: 'From photograph to decision',
      blocks: [
        { t: 'p', text: 'The workflow is designed so that technology proposes and the specialist decides. Step five is not optional: nothing becomes part of the record until a person has approved it.' },
        { t: 'module', name: 'qans-flow' },
      ],
    },
    {
      id: 'outputs',
      kicker: '05 — Prototype outputs',
      title: 'What the specialist receives',
      blocks: [
        { t: 'gallery', items: [
          { src: 'qans-boq', cap: 'From damage diagnosis to a bill of quantities for restoration.', alt: 'Slide showing damage diagnosis, quantity estimate and a bill of quantities table' },
          { src: 'qans-memory', cap: 'Wall memory: comparing surveys to see what changed.', alt: 'Slide showing a timeline of the same wall section across visits' },
          { src: 'qans-sitemap', cap: 'From one wall to a site-wide risk view.', alt: 'Aerial illustration of an earthen complex with walls highlighted by risk level' },
          { src: 'qans-prototype', cap: 'The working prototype on a phone.', alt: 'Hand holding a phone showing the QANS prototype interface' },
        ] },
        { t: 'caption', text: 'Slides from the QANS team solution deck. Illustrations of the site are visualisations, not survey results.' },
        { t: 'ledger',
          labels: { documented: 'Demonstrated in the prototype', proposed: 'Not claimed' },
          documented: [
            'Guided capture with a reference card and privacy blurring.',
            'Damage detection and measurement with confidence levels.',
            'Specialist review with a correction log.',
            'Bill of quantities and comparison between surveys.',
          ],
          proposed: [
            'Deployment at At-Turaif or any official heritage site.',
            'Procurement or endorsement by a heritage authority.',
            'Measured time savings or conservation results.',
          ],
        },
      ],
    },
    {
      id: 'reflection',
      kicker: '06 — Reflection',
      title: 'Tools that serve stewards',
      blocks: [
        { t: 'p', text: 'QANS reminded me that heritage work is a chain of human judgement. The interesting design problem was not detection but trust: how to show uncertainty honestly, keep the specialist in control, protect the privacy of people photographed on site and respect that the data belongs to the site and its stewards.' },
      ],
    },
  ],
};

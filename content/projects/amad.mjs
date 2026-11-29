
// Pieces transcribed from the team deck pp.15–20. "Inspired by" lines restate the deck;
// historical attributions are kept hedged exactly as in the source.
export const amadPieces = [
  { key: 'irth', name: 'Irth necklace', img: 'amad-irth',
    from: 'Al-Faw\'s triple inscriptions and animal figurines',
    form: 'A torque-like collar engraved with script, in recycled 21K gold set with dark diamond' },
  { key: 'ura', name: 'Ura collection', img: 'amad-ura',
    from: 'The handle of a vessel found at Al-Faw — a sign of attachment to the civilisation',
    form: 'A repeated geometric unit in 18K yellow and white gold with amethyst' },
  { key: 'kinda', name: 'Queen Kinda ring', img: 'amad-kinda',
    from: 'A first-century CE figure from Al-Faw that the team\'s sources describe as a queen of Kinda',
    form: 'Layered ring: crown, face and enamel colours echoing her garments' },
  { key: 'midad', name: 'Midad collection', img: 'amad-midad',
    from: 'A flower engraved on a gold necklace from Al-Faw',
    form: 'Pendant and earrings: the flower revived in enamel above long tassels' },
  { key: 'silah', name: 'Silah rings', img: 'amad-silah',
    from: 'The same engraved flower, read through Al-Faw\'s colours',
    form: 'Three finishes: blue enamel, red recalling hematite from Jabal Tuwayq, and diamond' },
  { key: 'maras', name: 'Maras ring', img: 'amad-maras',
    from: 'A camel figurine from Al-Faw; “maras” means steadfastness in hardship',
    form: 'An open gold form tracing the camel\'s hump — endurance and patience' },
];

export default {
  slug: 'amad',
  order: 6,
  featured: true,
  strand: 'interpret',
  name: 'AMAD',
  subname: 'Al-Faw-inspired jewelry collection concept',
  headline: 'A civilisation reinterpreted in jewelry.',
  insight: 'A museum object asks to be looked at. A piece of jewelry asks to be carried — a different kind of relationship with the past.',
  summary: 'A six-piece jewelry concept that translates researched forms from the Al-Faw archaeological landscape — figurines, engraved flowers, vessel handles — into a contemporary Saudi design language.',
  status: 'competition',
  tags: ['interpretation', 'crafts'],
  meta: {
    type: 'Jewelry collection concept (industrial hackathon, design track)',
    year: null,
    area: 'Heritage Interpretation · Jewelry · Creative Industries',
    role: 'Team leader — idea development and analysis',
    roleVerified: true,
    context: 'Industrial Hackathon (SIDF), design track — brief: contemporary jewelry with a Saudi identity for L\'AZURDE. A competition concept, not a commercial collection.',
    collaborators: 'Team AMAD: Retaj Alrasheed · Madaa Al-Ruwaizen (graphic design) · Rida Al Hamoud (marketing & finance) · Hawazen Al-Otaibi (jewelry design) · Afnan Al-Masoudi (jewelry design & entrepreneurship)',
  },
  glance: {
    decision: 'Every piece names its Al-Faw reference — a figurine, an engraved flower, a vessel handle — rather than a vague \'ancient\' look.',
    produced: 'A six-piece jewelry concept with team renders, material directions and a competition pitch; I led the team.',
    validate: 'Year and competition result; archaeological review of the interpretive text. Nothing was produced.',
  },
  palette: { accent: '#7D5E2C', tint: '#E9E1D3', ink: '#1F1915', onAccent: '#FEFCF7', dark: true },
  cover: { kind: 'image', src: 'amad-irth', alt: 'Render of the Irth collar in gold on a dark background with line sketches' },
  sections: [
    {
      id: 'question',
      kicker: '01 — The question',
      title: 'How do you carry a civilisation?',
      blocks: [
        { t: 'lead', text: 'The team began with a question written on the first page of the deck: how could a civilisation recognised by the world be turned into jewelry that shines now as it once did? “AMAD” — extent, continuity — named that ambition.' },
        { t: 'figure', src: 'amad-mark', alt: 'The AMAD Arabic wordmark embossed on paper', cap: 'The AMAD wordmark, from the team deck.' },
      ],
    },
    {
      id: 'research',
      kicker: '02 — Historical reference',
      title: 'Why Al-Faw',
      blocks: [
        { t: 'p', text: 'Al-Faw was a trading and cultural centre on caravan routes across Arabia, and the capital of the kingdom of Kinda. Excavations revealed houses, markets, temples and water channels, along with inscriptions, wall paintings, and plant and geometric ornament. In July 2024 its cultural landscape was inscribed on the UNESCO World Heritage List.' },
        { t: 'p', text: 'The team\'s research focused on material culture that could become wearable form: gold objects, figurines, engraved flowers and the colours of local painters — red led by hematite from nearby Jabal Tuwayq, alongside green and blue.' },
        { t: 'sources', items: [
          { label: 'UNESCO — The Cultural Landscape of Al-Faw Archaeological Area (1712)', url: 'https://whc.unesco.org/en/list/1712' },
        ] },
        { t: 'caption', text: 'The team\'s research board used museum photographs of Al-Faw objects. They are not reproduced here.' },
      ],
    },
    {
      id: 'process',
      kicker: '03 — Artifact-to-design process',
      title: 'Four moves from object to collection',
      blocks: [ { t: 'module', name: 'amad-process' } ],
    },
    {
      id: 'collection',
      kicker: '04 — The collection',
      title: 'Six pieces, six references',
      blocks: [
        { t: 'module', name: 'amad-pieces' },
        { t: 'caption', text: 'Concept renders by Team AMAD from the hackathon submission. Weights and materials are design specifications, not manufactured pieces.' },
      ],
    },
    {
      id: 'materials',
      kicker: '05 — Material directions',
      title: 'Sustainability as a design brief',
      blocks: [
        { t: 'cards', items: [
          { title: 'Gold', body: 'Recycled 18K and 21K alloys to reduce the carbon footprint.' },
          { title: 'Stones', body: 'Lab-grown alternatives to rare stones, preserving quality and appeal.' },
          { title: 'Techniques', body: '3D wax printing and laser cutting for fine engraving with less waste.' },
          { title: 'Packaging', body: 'Boxes from recycled board and palm fibre, in keeping with the collection\'s identity.' },
        ] },
        { t: 'note', tone: 'integrity', text: 'These are concept directions from the pitch. The collection was not produced or launched by L\'AZURDE, and the project implies no commission or employment.' },
      ],
    },
    {
      id: 'reflection',
      kicker: '06 — Reflection',
      title: 'Interpretation is a responsibility',
      blocks: [
        { t: 'p', text: 'Leading AMAD meant holding two disciplines together: the jewelry designers\' sense of form and wearability, and the discipline of not saying more about an object than the record allows. Every piece in the collection names its source. I would go further next time — working with archaeologists or museum educators to review the interpretive text before a single render is made.' },
      ],
    },
  ],
};

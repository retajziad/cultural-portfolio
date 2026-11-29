
// Star names as listed in the original deck (p.4), transliterated.
export const starryStars = [
  { en: 'Al-Jadi', note: 'the Pole Star', x: 50, y: 14, r: 2.4 },
  { en: 'Suhail', note: 'Canopus', x: 22, y: 78, r: 3 },
  { en: 'Al-Thurayya', note: 'the Pleiades', x: 70, y: 40, r: 1.6, cluster: true },
  { en: 'Al-Mirzam', note: 'the deck links it to Al-Shi\'ra, Sirius', x: 34, y: 62, r: 3.4 },
  { en: 'Al-Dabaran', note: 'Aldebaran', x: 78, y: 54, r: 2.6 },
  { en: 'Al-Jawza', note: 'Orion', x: 52, y: 58, r: 2, belt: true },
  { en: 'Al-Ayyuq', note: 'Capella', x: 84, y: 22, r: 2.6 },
];

// Hues transcribed (approximately) from the deck's colour palette page (p.6).
export const starryPalette = ['#EFE4D2', '#BF9A5A', '#93A9D8', '#4A55A6', '#1A2290', '#1C2B66', '#6447A8', '#8A8A8A', '#0B0B0B'];

export default {
  slug: 'starry-night',
  order: 10,
  featured: false,
  strand: 'interpret',
  name: 'Starry Night',
  subname: 'Abaya collection concept inspired by the AlUla sky',
  headline: 'Dressing in the names Arabs gave the stars.',
  insight: 'Before stars were numbers, they were names, seasons and directions. A garment can remember that.',
  summary: 'A self-initiated abaya and outerwear collection concept drawing on AlUla\'s dark skies and the stars known in Arab tradition — Suhail, Al-Thurayya, Al-Shi\'ra and others.',
  status: 'independent',
  tags: ['crafts', 'interpretation'],
  meta: {
    type: 'Fashion collection concept',
    year: null,
    area: 'Fashion · Cultural Astronomy · AlUla',
    role: 'Designer and author of the concept',
    roleVerified: true,
    context: 'Personal collection proposal presented under my own name',
    collaborators: null,
  },
  glance: {
    decision: 'Use the Arabic names of stars as the collection\'s source, instead of generic celestial motifs.',
    produced: 'A personal collection proposal: fifteen abaya designs described, a palette, and a proposed photoshoot and packaging.',
    validate: 'Year of the proposal. No garments were made; the deck\'s visuals are reference imagery.',
  },
  palette: { accent: '#1C2B66', tint: '#E9E4F0', ink: '#0E1230', onAccent: '#FEFCF7', dark: true },
  cover: { kind: 'native', name: 'stars' },
  sections: [
    {
      id: 'sky',
      kicker: '01 — The sky as source',
      title: 'AlUla after dark',
      blocks: [
        { t: 'lead', text: 'I have loved the stars since childhood. AlUla, with its clear skies and low light pollution, is one of the places in Saudi Arabia where the night sky can still be read with the naked eye — and its stars carry Arabic names that once guided seasons, travel and poetry.' },
        { t: 'module', name: 'starry-sky' },
        { t: 'caption', text: 'A typographic star index drawn for this site from the names listed in the original deck. Positions are compositional, not an astronomical chart.' },
      ],
    },
    {
      id: 'collection',
      kicker: '02 — The collection',
      title: 'Fifteen looks, one night',
      blocks: [
        { t: 'p', text: 'The concept developed fifteen abaya and outerwear designs. Some take a single star as their source — the first design is drawn from Al-Shi\'ra al-Yamaniyya (Sirius), the one star named explicitly in the Qur\'an besides the sun. Others take the sand tones of AlUla\'s desert with small gold stars at the sleeves, or the constellations seen above the city.' },
        { t: 'module', name: 'starry-palette' },
        { t: 'cards', items: [
          { title: 'Star-shaped details', body: 'Blazer-abaya buttons and embroidery in star forms.' },
          { title: 'Night materials', body: 'Black sequinned fabric, navy satin and metallic lapels.' },
          { title: 'Sand and gold', body: 'Desert tones with gold stars kept small and restrained.' },
        ] },
      ],
    },
    {
      id: 'world',
      kicker: '03 — Beyond the garment',
      title: 'Place, packaging and words',
      blocks: [
        { t: 'p', text: 'The proposal imagined the collection as a small world: a photoshoot set at Maraya in AlUla, night-sky packaging, and an abaya tag in blue carrying a single line — “You are a shining star.”' },
        { t: 'note', tone: 'integrity', text: 'The original deck illustrates the designs with mood and reference imagery rather than photographs of made garments, so those images are not reproduced. The photoshoot, photographer and packaging were proposals; nothing here implies they took place or that any named studio or agency was engaged.' },
      ],
    },
    {
      id: 'reflection',
      kicker: '04 — Reflection',
      title: 'Naming as heritage',
      blocks: [
        { t: 'p', text: 'Starry Night is an early, personal project, and it shows its age. But it holds an idea I keep returning to: intangible heritage includes the names we give to the world — and design can keep those names in circulation.' },
      ],
    },
  ],
};

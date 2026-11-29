
// Source: team pitch deck "Wijhat Misk" (7 slides, in Arabic), received 25 Nov 2026.
// The deck documents framing, problem, challenge, solution features, audiences and a proposed revenue model.
// It does NOT show: Retaj's individual role, the placement, prototype screens, route data or testing.
// Deck imagery is third-party (Al-Faw museum photography, Misk City promotional photos, AlUla landscape) — not reproduced.

// Flow as documented on the deck's "Solution" slide (p.5), in the order a user would meet it.
export const wijhatJourney = [
  { k: 'book', title: 'Book a ride', body: 'Reserve electric transport inside Misk City — scooter, bike, cart or ride-hail.', mode: 'task' },
  { k: 'route', title: 'Follow a cultural route', body: 'Navigate toward cultural points along routes guided by augmented reality.', mode: 'choice' },
  { k: 'listen', title: 'Listen', body: 'Hear immersive cultural audio guides on the way.', mode: 'encounter' },
  { k: 'see', title: 'See Al-Faw in 3D', body: 'View three-dimensional models of Saudi civilisation through AR while walking.', mode: 'encounter' },
];

export default {
  slug: 'wijhat-misk',
  order: 4,
  featured: true,
  strand: 'connect',
  name: 'Wijhat Misk',
  subname: 'Misk City mobility hackathon 2025 · culturally themed mobility track',
  headline: 'A journey of land and memory in Misk City.',
  insight: 'The team\'s own line puts it best: the challenge was not to build a mobility app, but to invent a living encounter with a civilisation.',
  summary: 'A team hackathon concept for an AR-based cultural mobility platform in Misk City: book a scooter or bike, follow cultural routes, listen to audio guides and meet Al-Faw through 3D models.',
  status: 'competition',
  recognition: '2nd place (as stated in my CV)',
  tags: ['experiences', 'interpretation'],
  meta: {
    type: 'Hackathon concept · pitch deck',
    year: '2025',
    area: 'Cultural Experiences · Mobility · Heritage Interpretation',
    role: 'Research and experience-design lead — as listed in my CV; not shown in the deck',
    roleVerified: false,
    context: 'Track: culturally themed, integrated mobility experiences in Misk City (deck marked #MGF25 · “Created by Youth”)',
    collaborators: 'Team “Wijhat Misk” (members are not named in the deck)',
  },
  glance: {
    decision: 'Frame the brief as a cultural experience, not a transport app: the deck\'s own challenge statement.',
    produced: 'A 7-slide Arabic pitch deck: Al-Faw context, problem, challenge, solution, audiences, revenue model.',
    validate: 'Prototype screens, my exact role, the placement certificate, AR safety while moving, specialist review of heritage content.',
  },
  palette: { accent: '#2F5A5E', tint: '#ECE6DA', ink: '#16211F', onAccent: '#FEFCF7' },
  cover: { kind: 'native', name: 'route' },
  sections: [
    {
      id: 'faw',
      kicker: '01 — Al-Faw',
      title: 'A Saudi civilisation at the edge of the Empty Quarter',
      blocks: [
        { t: 'lead', text: 'The deck opens with Al-Faw, in the Wadi ad-Dawasir governorate, as the cultural heart of the concept. UNESCO inscribed its cultural landscape on the World Heritage List in 2024, describing a site where the Empty Quarter meets Jabal Tuwayq and an interchange across Arabia from the mid-first millennium BCE to the fifth century CE.' },
        { t: 'note', tone: 'integrity', text: 'Al-Faw is not in Misk City. The concept proposed bringing its stories into the city\'s everyday movement, not recreating the site. The deck dates the civilisation from the 4th century BCE to the 3rd century CE, a narrower range than UNESCO\'s description, so any content would need specialist review.' },
        { t: 'sources', items: [
          { label: 'UNESCO — The Cultural Landscape of Al-Faw Archaeological Area (1712)', url: 'https://whc.unesco.org/en/list/1712' },
        ] },
      ],
    },
    {
      id: 'problem',
      kicker: '02 — The problem, as the team framed it',
      title: 'Heritage that people rarely get to meet',
      blocks: [
        { t: 'list', items: [
          'Saudi heritage and civilisations are not represented enough to the public, partly because modern tools for presenting them are limited.',
          'Users have no interactive, enjoyable way to discover Saudi civilisations.',
          'No mobility solution brings movement, culture and technology together in one experience.',
        ] },
        { t: 'caption', text: 'Paraphrased from the deck\'s “Problem” slide. These are the team\'s framing for the hackathon, not independently researched findings.' },
      ],
    },
    {
      id: 'challenge',
      kicker: '03 — The challenge',
      title: 'Not a mobility app — a living encounter',
      blocks: [
        { t: 'cards', items: [
          { title: 'Everyday movement', body: 'How do we bring Saudi civilisations into people\'s daily movement?' },
          { title: 'Learning on the way', body: 'How do we make moving around Misk an educational and cultural experience?' },
          { title: 'History in the city', body: 'How do we reshape our history so it becomes part of Misk City?' },
        ] },
        { t: 'caption', text: 'The three questions on the deck\'s “Challenge” slide.' },
      ],
    },
    {
      id: 'solution',
      kicker: '04 — The proposed solution',
      title: 'An AR-based cultural mobility platform',
      blocks: [
        { t: 'p', text: 'The deck proposes a platform inside Misk City that combines four things in one journey. The diagram below lays them out in the order a user would meet them.' },
        { t: 'module', name: 'wijhat-journey' },
        { t: 'cards', items: [
          { meta: 'Audience 1', title: 'Misk City residents', body: 'Daily trips inside the district.' },
          { meta: 'Audience 2', title: 'People interested in culture', body: 'Looking for a new way into Saudi heritage.' },
          { meta: 'Audience 3', title: 'Local and international visitors', body: 'First encounters with the city and its stories.' },
        ] },
        { t: 'ledger',
          labels: { documented: 'Proposed revenue model (deck)', proposed: 'What this does not mean' },
          documented: [
            'Transport bookings.',
            'Subscriptions for premium AR heritage content.',
            'Partnerships with culture and tourism bodies.',
            'Sponsorship from heritage-focused organisations.',
          ],
          proposed: [
            'No partnership, sponsorship or agreement exists.',
            'No service was launched or operated.',
            'No revenue or user figures exist.',
          ],
        },
      ],
    },
    {
      id: 'evidence',
      kicker: '05 — What was actually produced',
      title: 'A seven-slide pitch',
      blocks: [
        { t: 'facts', items: [
          { state: 'ok', k: 'Deliverable', v: 'Arabic pitch deck, 7 slides: cover, Al-Faw, problem, challenge, solution, audiences, revenue model' },
          { state: 'ok', k: 'Team', v: 'Team “Wijhat Misk” (named on the cover)' },
          { state: 'open', k: 'Prototype screens', v: 'Not in the deck — none are shown here' },
          { state: 'open', k: 'My role', v: 'Stated in my CV; not in the deck' },
          { state: 'open', k: 'Placement', v: '2nd place, as stated in my CV; not shown in the deck' },
        ] },
        { t: 'caption', text: 'The deck illustrates its slides with photographs of Al-Faw artefacts and Misk City promotional imagery from other sources. They are not reproduced here.' },
      ],
    },
    {
      id: 'validation',
      kicker: '06 — What still needs validation',
      title: 'Looking at it again, with a programmer\'s eye',
      blocks: [
        { t: 'p', text: 'These are my reflections now, written for this portfolio. They are not part of what the team submitted.' },
        { t: 'cards', items: [
          { title: 'Safety', body: 'The deck has users viewing AR while walking. On scooters and bikes, I would limit visual AR to moments when the user is stopped, and keep audio optional.' },
          { title: 'Authority of content', body: 'Audio stories and 3D models would need review by archaeologists or heritage educators, and must not pose as scans of real objects.' },
          { title: 'Culture as an option', body: 'Most trips are errands. The cultural layer should invite, not interrupt.' },
        ] },
      ],
    },
    {
      id: 'reflection',
      kicker: '07 — Reflection',
      title: 'Where culture meets routine',
      blocks: [
        { t: 'p', text: 'Wijhat Misk was an early attempt to put heritage where people already are rather than asking them to travel to it. The idea still holds. What I would add today is restraint: knowing when the story should stay quiet, and who should check it before anyone hears it.' },
      ],
    },
  ],
};

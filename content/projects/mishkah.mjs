
export const mishkahMethod = [
  'Upload the script',
  'Connect the camera feed',
  'Analyse the scene',
  'Check visual continuity',
  'Crew decides',
  'Review results',
];

export default {
  slug: 'mishkah',
  order: 9,
  featured: false,
  strand: 'connect',
  name: 'Mishkah',
  subname: 'Film & creative industries · early-stage venture',
  headline: 'Supporting the people behind the frame.',
  insight: 'On set, a detail noticed now is a decision. The same detail noticed in post-production is a reshoot.',
  summary: 'A Saudi film-tech product that helps production crews review scenes and catch possible visual and continuity issues while filming — adjacent work in the creative industries.',
  status: 'venture',
  tags: ['crafts'],
  meta: {
    type: 'Film-tech product development',
    year: '2026',
    area: 'Creative Industries · Film Production',
    role: 'Product, UX, research and communications',
    roleVerified: false,
    context: 'Early-stage Saudi venture serving film and TV production crews',
    collaborators: 'Mishkah team',
  },
  glance: {
    decision: 'The product\'s stated principle: the system flags, the crew decides.',
    produced: 'A company profile and product concept for on-set visual-continuity checks, in development.',
    validate: 'My official title and dates. No performance or savings figures are published.',
  },
  palette: { accent: '#B3122B', tint: '#EDEBE8', ink: '#0F0F10', onAccent: '#FEFCF7' },
  cover: { kind: 'image', src: 'mishkah-workflow', alt: 'Tablet on a dark set showing scene analysis, with workflow labels around it' },
  sections: [
    {
      id: 'context',
      kicker: '01 — Context',
      title: 'Why this belongs in a cultural portfolio',
      blocks: [
        { t: 'lead', text: 'Mishkah is not a heritage project. It is included because cultural production depends on the crews who make it, and supporting Saudi film production is part of the creative ecosystem I want to work in.' },
        { t: 'p', text: 'The product analyses the live camera feed to compare shots and flag possible visual inconsistencies, so the crew can decide before moving to the next scene. Its stated principle is that technology serves creativity rather than replacing it, with models designed around Arabic language and local context.' },
      ],
    },
    {
      id: 'method',
      kicker: '02 — Working method',
      title: 'Six steps on set',
      blocks: [
        { t: 'module', name: 'mishkah-method' },
        { t: 'figure', src: 'mishkah-workflow', wide: true, alt: 'Tablet interface illustrating the six-step method', cap: 'Method visual from the Mishkah company profile.' },
      ],
    },
    {
      id: 'contribution',
      kicker: '03 — My contribution',
      title: 'Product thinking for a creative industry',
      blocks: [
        { t: 'p', text: 'My work on Mishkah spans product and UX, research with production stakeholders, and communication materials such as the company profile. Commercial, technical and cost details are confidential and intentionally left out.' },
        { t: 'note', tone: 'integrity', text: 'No accuracy, cost-saving or commercial outcome is claimed here. Mishkah is a venture in development.' },
      ],
    },
  ],
};

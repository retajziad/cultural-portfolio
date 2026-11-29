
export const emaaPath = [
  { k: 'ask', title: 'Ask the creative question', body: 'Start from what the director or writer wants to understand — a scene, a turn, a silence — not from what can be measured.', gate: 'Is the question worth an audience\'s attention?' },
  { k: 'consent', title: 'Invite, don\'t observe', body: 'Audience members opt in, know what is collected and can leave the study without leaving the show.', gate: 'Is participation genuinely voluntary?' },
  { k: 'signal', title: 'Gather aggregate signals', body: 'Patterns across the room over time, never a profile of an individual.', gate: 'Could any output identify a person?' },
  { k: 'read', title: 'Read with the team', body: 'Signals are shown beside the script timeline and discussed by people who made the work.', gate: 'Are we treating a signal as a verdict?' },
  { k: 'act', title: 'Decide as artists', body: 'Insight informs rehearsal choices; it never replaces artistic judgement.', gate: 'Whose decision is this?' },
];

export default {
  slug: 'emaa',
  order: 8,
  featured: false,
  strand: 'connect',
  name: 'Emaa',
  subname: 'Masrahthon 2025 · Theatre',
  headline: 'Listening to an audience beyond applause.',
  insight: 'Applause arrives at the end. A creative team needs to understand what happened in the middle.',
  summary: 'A performing-arts concept exploring how AI-assisted, consent-based reading of audience response could help theatre makers understand how a performance is received.',
  status: 'competition',
  recognition: '3rd place',
  tags: ['performing', 'experiences'],
  meta: {
    type: 'Hackathon concept · audience-understanding prototype',
    year: '2025',
    area: 'Performing Arts · Audience Research',
    role: 'Team member (individual role not documented here)',
    roleVerified: false,
    context: 'Masrahthon 2025 — 3rd place',
    collaborators: 'Team project',
  },
  glance: {
    decision: 'Reframed here around consent and aggregate signals, so audiences stay participants rather than data subjects.',
    produced: 'A hackathon concept placed 3rd at Masrahthon 2025. Its original materials are not yet in this portfolio.',
    validate: 'My role, the team, prototype status. No emotion-recognition accuracy is claimed.',
  },
  palette: { accent: '#4B3A5E', tint: '#ECE7EE', ink: '#1C1724', onAccent: '#FEFCF7' },
  cover: { kind: 'native', name: 'pulse' },
  sections: [
    {
      id: 'challenge',
      kicker: '01 — The challenge',
      title: 'What a creative team cannot see from the wings',
      blocks: [
        { t: 'lead', text: 'Theatre makers usually learn how a performance landed through applause, reviews and conversation afterwards. These are valuable but late and partial: they rarely show where attention rose or drifted during the performance itself.' },
        { t: 'p', text: 'Emaa — “gesture” — asked whether technology could help creative teams listen more closely, without turning an audience into data subjects.' },
      ],
    },
    {
      id: 'questions',
      kicker: '02 — Respectful research questions',
      title: 'Questions worth asking an audience',
      blocks: [
        { t: 'list', items: [
          'Where in the performance did collective attention change?',
          'Did a moment intended as tension read as tension in the room?',
          'How do different performances of the same work compare?',
          'What do audiences say about the moments the signals highlight?',
        ] },
      ],
    },
    {
      id: 'pathway',
      kicker: '03 — Ethical insight pathway',
      title: 'Five steps, five gates',
      blocks: [
        { t: 'p', text: 'I have rewritten the concept here as a pathway in which every step carries an ethical gate — a question that must be answered before moving on.' },
        { t: 'module', name: 'emaa-path' },
      ],
    },
    {
      id: 'limits',
      kicker: '04 — Limits',
      title: 'What this is not',
      blocks: [
        { t: 'ledger',
          labels: { documented: 'The concept explores', proposed: 'Not claimed' },
          documented: [
            'AI-assisted reading of aggregate audience response.',
            'Insight presented to creative teams alongside the script.',
          ],
          proposed: [
            'Validated emotion recognition or accuracy figures.',
            'Deployment in any theatre, or measured audience outcomes.',
            'Monitoring of individuals.',
          ],
        },
      ],
    },
    {
      id: 'reflection',
      kicker: '05 — Reflection',
      title: 'Audiences are participants',
      blocks: [
        { t: 'p', text: 'Emaa sharpened a conviction that runs through my work: audiences are participants with rights, not targets to be optimised. The most valuable outcome of a tool like this would be better conversations between makers and audiences — not more data.' },
      ],
    },
  ],
};

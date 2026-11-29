// Shared vocabulary for the content model.
// The site is English-only: every human-readable value is a plain string.
// Editorial text lives in /content/projects/*.mjs; layout lives in /build.mjs.


/** Scope / status labels — never upgrade a project's status in copy. */
export const STATUS = {
  delivered:   { label: 'Delivered',            note: 'Public activity that took place' },
  competition: { label: 'Competition Concept', note: 'Developed for a hackathon or competition brief' },
  prototype:   { label: 'Prototype',               note: 'Working or demonstrable prototype, not deployed' },
  independent: { label: 'Independent Concept',     note: 'Self-initiated, not commissioned' },
  proposed:    { label: 'Proposed Extension',     note: 'New curatorial direction, not executed' },
  venture:     { label: 'Early-stage Venture',      note: 'Product in development' },
};

/** Filters for /work — a project may carry several. */
export const TAGS = {
  programming:    'Cultural Programming',
  interpretation: 'Heritage Interpretation',
  experiences:    'Cultural Experiences',
  crafts:         'Crafts & Creative Industries',
  conservation:   'Heritage Conservation',
  performing:     'Performing Arts',
};

/** Practice strands used on Home and Approach. */
export const STRANDS = {
  interpret: 'Interpret',
  activate:  'Activate',
  connect:   'Connect',
};

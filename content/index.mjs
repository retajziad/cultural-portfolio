// Single entry point for all content. Add a project by creating a file in ./projects
// and listing it here — no layout code needs to change.
import workshop from './projects/workshop.mjs';
import hirfatna from './projects/hirfatna.mjs';
import sadu from './projects/sadu.mjs';
import wijhat from './projects/wijhat.mjs';
import thamratna from './projects/thamratna.mjs';
import amad from './projects/amad.mjs';
import qans from './projects/qans.mjs';
import emaa from './projects/emaa.mjs';
import mishkah from './projects/mishkah.mjs';
import starry from './projects/starry.mjs';

export const projects = [workshop, hirfatna, sadu, wijhat, thamratna, amad, qans, emaa, mishkah, starry]
  .sort((a, b) => a.order - b.order);

export * from './schema.mjs';
export * from './site.mjs';
export { workshopProcess, workshopSKA, workshopPractice, workshopAgenda, workshopDocs } from './projects/workshop.mjs';
export { hirfatnaCalendar, hirfatnaSectors, hirfatnaJourney, hirfatnaRunShow, hirfatnaDecisions, hirfatnaGates, hirfatnaRoles, hirfatnaBudget, hirfatnaDocs } from './projects/hirfatna.mjs';
export { saduPalette, saduObjects, saduThreads, saduFrames, saduLedger, saduMeasures, saduDocs } from './projects/sadu.mjs';
export { wijhatJourney } from './projects/wijhat.mjs';
export { thamratnaMatrix } from './projects/thamratna.mjs';
export { amadPieces } from './projects/amad.mjs';
export { qansFlow } from './projects/qans.mjs';
export { emaaPath } from './projects/emaa.mjs';
export { mishkahMethod } from './projects/mishkah.mjs';
export { starryStars, starryPalette } from './projects/starry.mjs';

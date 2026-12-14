import { foundationDemos } from './demos/foundations.js';
import { layoutDemos } from './demos/layouts.js';
import { componentDemos } from './demos/components.js';
import { motionDemos } from './demos/motion.js';
import { stateDemos } from './demos/states.js';
import { flowDemos } from './demos/flows.js';
import { accessibilityDemos } from './demos/accessibility.js';
import { qualityDemos } from './demos/quality.js';
import { workspaceDemos } from './demos/workspace.js';
import { practiceDemos } from './demos/handbook.js';
import {appWidgetDemos} from './demos/app-widgets.js';
import {interactionDemos} from './demos/interaction-studies.js';
import {spatialCamera} from './demos/spatial.js';
import {compositionReview} from './demos/composition-review.js';
export const demos = [...foundationDemos,...layoutDemos,...componentDemos,...motionDemos,...stateDemos,...flowDemos,...accessibilityDemos,...qualityDemos,...workspaceDemos,...practiceDemos,...appWidgetDemos,...interactionDemos,spatialCamera,compositionReview];
export const byId = new Map(demos.map(demo=>[demo.id,demo]));
export const sourceModules={foundations:'foundations',layouts:'layouts',components:'components',motion:'motion',states:'states',flows:'flows',accessibility:'accessibility',quality:'quality',practice:'handbook',apps:'app-widgets',studies:'interaction-studies'};

// Keep the gallery focused. Existing handbook, saved, and standalone links
// still resolve through the full catalog, including older teaching examples.
const galleryIds = new Set([
  'semantic-colors','type-scale','spacing-grid','surface-hierarchy',
  'editorial-layout','dashboard-shell','master-detail','mobile-navigation','bento-grid','split-pane',
  'button-family','form-fields','tabs-segments','dialog-sheet','data-table','command-search','custom-select','contextual-overlays',
  'spatial-camera','card-stack','dock-magnification','liquid-distortion','drag-reorder','shared-element',
  'async-states','validation-recovery','optimistic-undo','search-states',
  'onboarding-flow','checkout-flow','kanban-board','autosave-draft',
  'keyboard-focus','contrast-lab','reduced-motion',
  'responsive-lab','visual-qa','accessible-charts',
  'composition-review','heuristic-review','information-architecture',
  'app-music','app-focus','app-weather','app-calendar','app-tasks','app-notes',
  'study-morph','study-spring','study-layout','study-feedback','study-progress','study-stack',
]);
export const libraryDemos = demos.filter(demo=>galleryIds.has(demo.id));
export const featuredOrder=['spatial-camera','card-stack','composition-review','editorial-layout','dock-magnification','semantic-colors','app-music','custom-select','optimistic-undo','checkout-flow','keyboard-focus','responsive-lab','study-stack','liquid-distortion','study-morph','study-layout'];
export function orderedDemos(list){return [...list].sort((a,b)=>{const ai=featuredOrder.indexOf(a.id),bi=featuredOrder.indexOf(b.id);return (ai<0?999:ai)-(bi<0?999:bi);});}

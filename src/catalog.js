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
export const libraryDemos = [...foundationDemos,...layoutDemos,...componentDemos,...motionDemos,...stateDemos,...flowDemos,...accessibilityDemos,...qualityDemos,...workspaceDemos,...practiceDemos,...appWidgetDemos,...interactionDemos];
// Keep previously published studies available to bookmarks and standalone exports.
export const demos = [...libraryDemos,spatialCamera,compositionReview];
export const byId = new Map(demos.map(demo=>[demo.id,demo]));
export const sourceModules={foundations:'foundations',layouts:'layouts',components:'components',motion:'motion',states:'states',flows:'flows',accessibility:'accessibility',quality:'quality',practice:'handbook',apps:'app-widgets',studies:'interaction-studies'};
export const featuredOrder=['shape-morph','animated-icons','dock-magnification','micro-feedback','rolling-numbers','press-ripple','spring-lab','sticker-attachment','magnetic-button','shared-element','tabs-segments','card-stack','svg-path-morph','button-family','bento-grid','canvas-workspace','wallet-customizer','split-pane','kinetic-type','accessible-charts','command-search','form-fields','dialog-sheet','onboarding-flow'];
export function orderedDemos(list){return [...list].sort((a,b)=>{const ai=featuredOrder.indexOf(a.id),bi=featuredOrder.indexOf(b.id);return (ai<0?999:ai)-(bi<0?999:bi);});}

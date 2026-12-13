import { foundationDemos } from './demos/foundations.js';
import { layoutDemos } from './demos/layouts.js';
import { componentDemos } from './demos/components.js';
import { motionDemos } from './demos/motion.js';
import { stateDemos } from './demos/states.js';
import { flowDemos } from './demos/flows.js';
import { accessibilityDemos } from './demos/accessibility.js';
import { qualityDemos } from './demos/quality.js';
export const demos = [...foundationDemos,...layoutDemos,...componentDemos,...motionDemos,...stateDemos,...flowDemos,...accessibilityDemos,...qualityDemos];
export const byId = new Map(demos.map(demo=>[demo.id,demo]));
export const sourceModules={foundations:'foundations',layouts:'layouts',components:'components',motion:'motion',states:'states',flows:'flows',accessibility:'accessibility',quality:'quality'};
export const featuredOrder=['spring-lab','dashboard-shell','semantic-colors','dialog-sheet','shared-element','wallet-customizer','tabs-segments','editorial-layout','async-states','type-scale','drag-reorder','onboarding-flow'];
export function orderedDemos(list){return [...list].sort((a,b)=>{const ai=featuredOrder.indexOf(a.id),bi=featuredOrder.indexOf(b.id);return (ai<0?999:ai)-(bi<0?999:bi);});}

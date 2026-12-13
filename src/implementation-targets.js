// Retouch UI original material. See LICENSE and ATTRIBUTION.md.
export const implementationPatterns = [
  {id:'theme-system',title:'A theme that follows you',category:'Foundations',short:'Theme system',summary:'Choose light, dark, or your device preference without losing the current task.',steps:['Change the appearance.','Try the system preference.','Keep the same content and controls available in every theme.']},
  {id:'study-layout',title:'One collection. Two views.',category:'Layouts',short:'Adaptive layout',summary:'Recompose a useful collection between grid and list while retaining its state.',steps:['Change between Grid and List.','Complete or select an item.','Change the layout again and check that the task state stays with it.']},
  {id:'custom-select',title:'A choice with context',category:'Components',short:'Rich selection',summary:'Choose an owner with useful context, unavailable choices, and a deliberate commit.',steps:['Choose another available teammate.','Explore the keyboard or native selection controls.','Cancel or try an unavailable state without losing the committed owner.']},
  {id:'study-morph',title:'Make room for a thought',category:'Motion & flows',short:'Morphing composer',summary:'Expand a compact action into an editable form, validate it, and return without losing your draft.',steps:['Expand the composer.','Enter a title and note, then collapse and reopen.','Submit a valid local draft and inspect the result.']}
];

export const implementationTargets = [
  {id:'react-ts',label:'React',language:'TypeScript',family:'web',detail:'Typed components, state, effects, and real DOM semantics.',run:'npm run dev'},
  {id:'vue',label:'Vue',language:'Vue + TypeScript',family:'web',detail:'Single-file components, reactive state, and scoped component lifetime.',run:'npm run dev'},
  {id:'svelte',label:'Svelte',language:'Svelte + TypeScript',family:'web',detail:'Compiled components, reactive state, and purposeful transitions.',run:'npm run dev'},
  {id:'nextjs',label:'Next.js',language:'React + TypeScript',family:'web',detail:'App Router components with a real static export.',run:'npm run dev'},
  {id:'tailwind',label:'Tailwind',language:'React + TypeScript + Tailwind CSS',family:'web',detail:'Utility styling with real React behavior. Tailwind is the styling layer.',run:'npm run dev'},
  {id:'swiftui',label:'SwiftUI',language:'Swift',family:'native',detail:'Native Apple views, state, layout, and accessibility.',run:'swift run RetouchShowcase'},
  {id:'react-native',label:'React Native',language:'TypeScript + Expo',family:'native',detail:'Native View, Text, Pressable, input, and modal primitives.',run:'npm start'},
  {id:'flutter',label:'Flutter',language:'Dart',family:'native',detail:'Material widgets, state, semantics, and adaptive layout.',run:'flutter run'},
  {id:'compose',label:'Jetpack Compose',language:'Kotlin',family:'native',detail:'Android composables, remembered state, Material, and semantics.',run:'./gradlew assembleDebug'}
];

export const implementationPatternById = new Map(implementationPatterns.map(item=>[item.id,item]));
export const implementationTargetById = new Map(implementationTargets.map(item=>[item.id,item]));
export function implementationAssetURL(url,version) {
  return /^[a-f0-9]{12}$/.test(version||'') ? url+(url.includes('?')?'&':'?')+'v='+version : url;
}
export function implementationPreviewURL(targetId,exampleId,version) {
  const target=implementationTargetById.get(targetId);
  if(!target || target.family!=='web' || !implementationPatternById.has(exampleId))return null;
  return implementationAssetURL(targetId==='nextjs' ? './implementations/nextjs/examples/'+exampleId+'/' : './implementations/'+targetId+'/?example='+exampleId,version);
}
export function implementationRoute(targetId,exampleId,tab='preview') {
  const target=implementationTargetById.has(targetId)?targetId:'react-ts';
  const query=new URLSearchParams({target});
  if(implementationPatternById.has(exampleId))query.set('example',exampleId);
  if(['code','guide'].includes(tab))query.set('tab',tab);
  return '#/implementations?'+query.toString();
}

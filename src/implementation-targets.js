// Retouch UI original material. See LICENSE and ATTRIBUTION.md.
export const implementationPatterns = [
  {id:'theme-system',title:'A theme that follows you',category:'Foundations',short:'Theme system',summary:'Choose light, dark, or your device preference without losing the current task.',steps:['Change the appearance.','Try the system preference.','Keep the same content and controls available in every theme.']},
  {id:'study-layout',title:'One collection. Two views.',category:'Layouts',short:'Adaptive layout',summary:'Recompose a useful collection between grid and list while retaining its state.',steps:['Change between Grid and List.','Complete or select an item.','Change the layout again and check that the task state stays with it.']},
  {id:'custom-select',title:'A choice with context',category:'Components',short:'Rich selection',summary:'Choose an option with useful context, unavailable choices, and a deliberate commit.',steps:['Choose another available option.','Explore the keyboard or native selection controls.','Cancel or try an unavailable state without losing the committed choice.']},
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

const stackLogos = {
  web:'html5', 'react-ts':'react', vue:'vuedotjs', svelte:'svelte', nextjs:'nextdotjs',
  tailwind:'tailwindcss', swiftui:'swift', 'react-native':'react', flutter:'flutter', compose:'jetpackcompose'
};

export function stackMark(id) {
  return '<img class="lib-stack-mark" src="./assets/stacks/'+stackLogos[id]+'.svg" width="20" height="20" alt="" aria-hidden="true">';
}

export function renderComponentSource(demo) {
  const ports = implementationPatternById.has(demo.id) ? implementationTargets : [];
  return '<section class="lib-source"><h3>Get '+demo.title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</h3>'+
    (ports.length?'<nav class="lib-stack-row" aria-label="Source format"><button class="lib-stack-link" type="button" data-source-stack="web" aria-pressed="true">'+stackMark('web')+'Web</button>'+ports.map(target=>
      '<a class="lib-stack-link" data-source-stack="'+target.id+'" href="'+implementationRoute(target.id,demo.id,'code').replaceAll('&','&amp;')+'">'+stackMark(target.id)+'<span>'+target.label+'</span></a>').join('')+'</nav>':'')+
    '<p data-source-description>Standalone web example · HTML, CSS and JavaScript</p>'+
    '<div class="lib-source-actions"><button type="button" class="button primary" data-copy-component>Copy HTML</button>'+
    '<a class="button" data-source-download href="./examples/'+demo.id+'.html" download="retouch-'+demo.id+'.html">Download HTML</a>'+
    '<a class="button" data-source-files hidden>Browse project files</a></div>'+
    '<p class="lib-source-status" data-source-status role="status"></p>'+
    '<p class="lib-source-credit"><a href="#/credits">Reuse terms and attribution</a></p></section>';
}

export function bindComponentSource(panel,demo,{copy,webSource}) {
  const document=panel.ownerDocument,view=document.defaultView;
  const version=document.querySelector('meta[name="retouch-build"]')?.content;
  const button=panel.querySelector('[data-copy-component]'),download=panel.querySelector('[data-source-download]');
  const description=panel.querySelector('[data-source-description]'),status=panel.querySelector('[data-source-status]');
  const files=panel.querySelector('[data-source-files]'),webHref=download.getAttribute('href'),webName=download.download;
  const manifests=new Map();
  let request=0,source=webSource;
  button.addEventListener('click',()=>{if(source)copy(source());});
  for(const choice of panel.querySelectorAll('[data-source-stack]')){
    choice.addEventListener('click',async event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      const id=choice.dataset.sourceStack,target=implementationTargetById.get(id),token=++request;
      for(const link of panel.querySelectorAll('a[data-source-stack]')){if(link===choice)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');}
      panel.querySelector('button[data-source-stack]').setAttribute('aria-pressed',String(!target));
      status.textContent='';
      if(!target){
        source=webSource;button.disabled=false;button.textContent='Copy HTML';
        download.href=webHref;download.download=webName;download.textContent='Download HTML';
        description.textContent='Standalone web example · HTML, CSS and JavaScript';files.hidden=true;
        return;
      }
      source=null;button.disabled=true;button.textContent='Copy component file';
      const archive='retouch-'+id+'.zip';
      download.href=implementationAssetURL('./downloads/'+archive,version);
      download.download=archive;download.textContent='Download project ZIP';
      files.href=choice.href;files.hidden=false;
      description.textContent=target.label+' · '+target.language;
      status.textContent='Loading component source…';
      try{
        if(!manifests.has(id)){
          const url=implementationAssetURL('./implementations/'+id+'/source.json',version);
          manifests.set(id,view.fetch(url).then(response=>{
            if(!response.ok)throw new Error('Unavailable');
            return response.json();
          }).catch(error=>{manifests.delete(id);throw error;}));
        }
        const data=await manifests.get(id);
        if(token!==request||!panel.isConnected)return;
        const entry=data.demos?.find(item=>item.id===demo.id)?.entry;
        const file=data.target===id&&data.files?.find(item=>item.path===entry);
        if(typeof file?.content!=='string')throw new Error('Missing component file');
        source=()=>file.content;button.disabled=false;
        description.textContent=target.label+' · '+file.path;
        status.textContent='The project ZIP includes the files this component imports.';
      }catch{
        if(token!==request||!panel.isConnected)return;
        status.textContent='Copy is unavailable. Choose this stack again to retry or download the project ZIP.';
      }
    });
  }
}

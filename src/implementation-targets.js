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
  const title=demo.title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const ports=implementationPatternById.has(demo.id)?implementationTargets:[];
  return '<section class="lib-source" data-source-example="'+demo.id+'"><h3>Get '+title+'</h3>'+
    (ports.length?'<label class="lib-source-picker">Implementation <select data-source-stack><option value="web">HTML + CSS + JavaScript</option>'+ports.map(target=>'<option value="'+target.id+'">'+target.label+'</option>').join('')+'</select></label>':'')+
    '<p data-source-description>Standalone web example · HTML, CSS and JavaScript in one file.</p>'+
    '<p class="lib-source-context" data-source-context>'+(ports.length?'This file reproduces the Library preview. Choose a framework to inspect its implementation and matching preview.':'This example currently ships as HTML, CSS and JavaScript. <a href="#/implementations">Explore the '+implementationPatterns.length+' patterns with framework implementations.</a>')+'</p>'+
    '<div class="lib-source-actions"><button type="button" class="button primary" data-copy-component>Copy component</button>'+
    '<a class="button" data-source-download href="./examples/'+demo.id+'.html" download="retouch-'+demo.id+'.html">Download HTML</a>'+
    '<button class="button" type="button" data-show-source aria-expanded="false">Show code</button></div>'+
    '<a class="text-link lib-source-preview" data-source-preview target="_blank" rel="noopener" hidden>Open implementation preview ↗</a>'+
    '<label class="lib-source-picker" data-source-files hidden>Project file <select aria-label="Project file"></select></label>'+
    '<p data-source-status role="status"></p><pre class="lib-source-code" data-source-code tabindex="0" aria-label="Component source" hidden><code></code></pre>'+
    '<p class="lib-source-credit"><a href="#/credits">Reuse terms and attribution</a></p></section>';
}

export function bindComponentSource(panel,{copy,webSource,signal}) {
  const root=panel.querySelector('[data-source-example]');
  const find=selector=>root.querySelector(selector);
  const document=root.ownerDocument,view=document.defaultView;
  const select=find('[data-source-stack]'), filePicker=find('[data-source-files]');
  const files=filePicker.querySelector('select');
  const description=find('[data-source-description]'), status=find('[data-source-status]');
  const context=find('[data-source-context]'), preview=find('[data-source-preview]');
  const button=find('[data-show-source]'), copyButton=find('[data-copy-component]'), download=find('[data-source-download]');
  const code=find('[data-source-code]');
  const webURL=download.getAttribute('href'),webName=download.getAttribute('download');
  const example=root.dataset.sourceExample;
  const version=document.querySelector('meta[name="retouch-build"]')?.content;
  const cache=new Map();
  let request=0,entries=[],source=webSource,visible=false;
  const on=(element,event,handler)=>element?.addEventListener(event,handler,{signal});

  function show(value) {
    visible=value;
    button.setAttribute('aria-expanded',String(value));
    button.textContent=value?'Hide code':'Show code';
    code.hidden=!value;
    code.querySelector('code').textContent=value?source():'';
  }
  on(button,'click',()=>{if(button.dataset.retry==='true')load();else show(!visible);});
  on(copyButton,'click',()=>copy(source()));
  on(files,'change',()=>{source=()=>entries.find(file=>file.path===files.value)?.content||'';show(visible);});
  on(select,'change',load);

  async function load() {
    const token=++request,id=select.value,target=implementationTargetById.get(id);
    status.textContent='';
    delete button.dataset.retry;
    filePicker.hidden=true;
    preview.hidden=true;
    preview.removeAttribute('href');
    show(false);
    if(!target){
      source=webSource;
      description.textContent='Standalone web example · HTML, CSS and JavaScript in one file.';
      context.textContent='This file reproduces the Library preview, including its styles and behavior.';
      download.href=webURL;
      download.download=webName;
      download.textContent='Download HTML';
      download.hidden=false;
      button.disabled=copyButton.disabled=false;
      copyButton.textContent='Copy component';
      return;
    }
    description.textContent=target.label+' · '+target.language+' · '+(target.family==='web'?'web implementation':'native adaptation');
    context.textContent=target.family==='native'
      ? 'Platform-native controls and source. The Library Preview tab shows the HTML example; run this project in its platform tools and read its validation notes.'
      : example==='custom-select'
        ? 'The same task-assignment design and controls, implemented in '+target.label+'. Open its compiled preview to review this exact project.'
        : 'A framework adaptation of this interaction. Its composition can differ from the HTML example; open the matching preview to see what this source renders.';
    download.hidden=true;
    button.disabled=copyButton.disabled=true;
    copyButton.textContent='Copy file';
    status.textContent='Loading project source…';
    try{
      let data=cache.get(id);
      if(!data){
        const response=await view.fetch(implementationAssetURL('./implementations/'+id+'/source.json',version),{signal});
        if(!response.ok)throw new Error('Source unavailable');
        data=await response.json();
      }
      if(token!==request||!root.isConnected||signal?.aborted)return;
      const demo=data.demos?.find(item=>item.id===example);
      if(data.target!==id||!Array.isArray(demo?.files)||!Array.isArray(data.files))throw new Error('Source unavailable');
      const fileIndex=new Map(data.files.filter(file=>typeof file?.path==='string'&&typeof file.content==='string').map(file=>[file.path,file]));
      entries=[...new Set([demo.entry,...demo.files])].map(path=>fileIndex.get(path)).filter(Boolean);
      if(!entries.length||entries[0].path!==demo.entry)throw new Error('Source unavailable');
      cache.set(id,data);
      files.replaceChildren(...entries.map(file=>new view.Option(file.path,file.path)));
      source=()=>entries.find(file=>file.path===files.value)?.content||'';
      filePicker.hidden=entries.length<2;
      download.href=implementationAssetURL('./downloads/retouch-'+id+'.zip',version);
      download.download='retouch-'+id+'.zip';
      download.textContent='Project ZIP';
      download.hidden=false;
      button.disabled=copyButton.disabled=false;
      if(target.family==='web'){
        preview.href=implementationPreviewURL(id,example,version);
        preview.textContent='Open '+target.label+' preview ↗';
        preview.hidden=false;
      }
      status.textContent='';
      show(true);
    }catch{
      if(token!==request||!root.isConnected||signal?.aborted)return;
      status.textContent='Source could not load. Choose the stack again to retry.';
      button.textContent='Retry source';
      button.dataset.retry='true';
      button.disabled=false;
    }
  }
}

import {cameraImages} from './camera-images.js';

export const compositionReview = {
  id:'composition-review',category:'practice',sourceModule:'composition-review',
  title:'Composition review',summary:'Compare an editorial cover with a compact reference sheet and keep the same selected view.',
  tags:['composition','typography','art direction','comparison','layout'],cardHeight:420,previewHeight:565,
  html:`<section class="composition-study">
    <div class="composition-modes" role="group" aria-label="Composition">
      <button type="button" data-layout="cover" aria-pressed="true">Cover</button>
      <button type="button" data-layout="index" aria-pressed="false">Reference sheet</button>
    </div>
    <article class="composition-entry" data-layout="cover" aria-labelledby="composition-title">
      <figure class="composition-art"><img src="${cameraImages.poster}" alt="Vintage video camera seen from an angle"></figure>
      <div class="composition-text"><p>Object study</p><h2 id="composition-title">A camera in three views.</h2><p id="composition-note">A three-lens turret, a winding key, and a compact metal body.</p></div>
      <div class="composition-views" role="group" aria-label="Image angle">
        ${[['Overview','Vintage video camera seen from an angle',cameraImages.poster],['Side','Vintage video camera winding mechanism',cameraImages.side],['Top','Vintage camera seen from above',cameraImages.top]].map(([name,alt,url],i)=>`<button type="button" data-image="${url}" data-alt="${alt}" aria-pressed="${i===0}">${name}</button>`).join('')}
      </div>
    </article>
    <p class="composition-caption" role="status">Cover gives the object the most space.</p>
    <a class="composition-credit" href="https://polyhaven.com/a/vintage_video_camera" target="_blank" rel="noopener noreferrer">Camera imagery · Poly Haven, CC0</a>
  </section>`,
  css:`
    .composition-study{max-width:644px;width:100%;margin:auto;text-align:left}
    .composition-entry{display:grid;gap:12px;grid-template-areas:"art" "text" "views";margin:10px 0;border-block:1px solid var(--line);padding:12px 0}
    .composition-modes,.composition-views{display:flex;flex-wrap:wrap;gap:6px}
    .composition-modes button,.composition-views button{min-height:44px;padding:4px 9px;border-radius:4px;font-size:12px}
    .composition-modes button[aria-pressed=true],.composition-views button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
    .composition-art{grid-area:art;min-width:0;margin:0;overflow:hidden;background:#373b35;border-radius:4px}
    .composition-art img{height:clamp(130px,39vw,218px);width:100%;object-fit:contain;display:block;padding:8px}
    .composition-text{grid-area:text;align-self:center;min-width:0}
    .composition-text>p{color:var(--muted);font-size:12px;line-height:1.5;margin:5px 0}
    .composition-text h2{font:500 clamp(25px,6vw,47px)/.99 Georgia,serif;letter-spacing:-.04em;margin:6px 0 8px;text-wrap:balance}
    .composition-views{grid-area:views;align-content:start}
    .composition-entry[data-layout=index]{grid-template-columns:minmax(0,3fr) minmax(0,2fr);grid-template-areas:"text art" "views views";gap:12px}
    .composition-entry[data-layout=index] .composition-text h2{font:650 clamp(16px,3.5vw,23px)/1.12 system-ui,sans-serif;letter-spacing:-.035em;text-wrap:initial}
    .composition-entry[data-layout=index] .composition-art img{height:110px}
    .composition-caption{font-size:12px;margin:0 0 5px}
    .composition-credit{color:var(--muted);font-size:11px;text-underline-offset:3px}
    [data-compact=true] .composition-art img{height:133px}
  `,
  setup:function(){
    const entry=$('.composition-entry'),image=$('.composition-art img'),status=$('.composition-caption');
    const modes=$$('.composition-modes button'),angles=$$('.composition-views button');
    function select(buttons,active){
      buttons.forEach(button=>button.setAttribute('aria-pressed',String(button===active)));
    }
    modes.forEach(button=>button.addEventListener('click',()=>{
      if(entry.dataset.layout===button.dataset.layout)return;
      const first=image.getBoundingClientRect();
      image.getAnimations?.().forEach(animation=>animation.cancel());
      entry.dataset.layout=button.dataset.layout;
      const last=image.getBoundingClientRect();
      if(last.width&&last.height){
        animate(image,[{transformOrigin:'top left',transform:`translate(${first.x-last.x}px,${first.y-last.y}px) scale(${first.width/last.width},${first.height/last.height})`,opacity:.5},{transform:'none',opacity:1}],{duration:245,easing:'cubic-bezier(.2,.7,.2,1)'});
      }
      select(modes,button);
      status.textContent=button.dataset.layout==='cover'?'Cover gives the object the most space.':'Reference sheet puts the title and description on the reading edge.';
    }));
    angles.forEach(button=>button.addEventListener('click',()=>{
      image.src=button.dataset.image;
      image.alt=button.dataset.alt;
      select(angles,button);
      status.textContent=button.textContent+' image selected.';
    }));
  },
  usage:'Use the same content in both layouts to isolate the effect of composition. An editorial cover prioritizes seeing the object. A compact reference sheet makes its title, description, and related actions easier to scan.',
  steps:['Choose Side.','Switch to Reference sheet and verify that the same image remains selected.','Switch back to Cover and compare the role of the heading.'],
  accessibility:['Controls retain focus, labels and selection across both modes.','The image has a description for each angle.','Reduced motion retains both layouts without moving the image.'],
  performance:['Both modes use the same DOM and image.','The short image transition animates transform and opacity.'],
  principles:[{title:'Give each layout a task',body:'Change the image scale and the reading order deliberately. Keep content and actions equivalent so you can compare which layout works better.'}],
  sources:['https://www.framer.com/academy/lessons/framer-fundamentals-stacks-vs-grids','https://www.framer.com/marketplace/templates/substance/','https://polyhaven.com/a/vintage_video_camera']
};

import {cameraImages} from './camera-images.js';
import {cameraMesh} from './camera-mesh.js';

export const cameraSource = 'https://polyhaven.com/a/vintage_video_camera';
const cameraCredit = '<a href="'+cameraSource+'" target="_blank" rel="noopener noreferrer">Camera by James Ray Cock and Jenelle van Heerden · Poly Haven, CC0</a>';

// Original interaction and rendering code. The mesh and texture are credited CC0 derivatives.
export const spatialCamera = {
  id:'spatial-camera', category:'motion', title:'Object study · Vintage camera',
  summary:'Examine a textured camera from the front, side, or top, then orbit it for a closer look.',
  tags:['3D','WebGL','camera','orbit','asset'], cardHeight:400, previewHeight:548, sourceModule:'spatial',
  html:`<section class="object-study" aria-labelledby="object-heading">
    <header><p>Object study</p><h2 id="object-heading">Vintage camera</h2></header>
    <figure class="object-image">
      <img id="object-poster" src="${cameraImages.poster}" alt="A vintage camera with a three-lens turret">
      <canvas id="object-canvas" aria-hidden="true" hidden></canvas>
      <div id="object-mesh" hidden>${JSON.stringify(cameraMesh)}</div>
    </figure>
    <div class="object-controls" aria-label="Camera views">
      <button type="button" data-camera-view="front" aria-pressed="false">Front</button>
      <button type="button" data-camera-view="side" aria-pressed="false">Side</button>
      <button type="button" data-camera-view="top" aria-pressed="false">Top</button>
      <button type="button" id="object-orbit">Orbit in 3D</button>
    </div>
    <div class="object-controls" id="object-rotation" aria-label="Orbit controls" hidden>
      <button type="button" data-camera-step="-1" aria-label="Rotate left">←</button>
      <button type="button" data-camera-step="1" aria-label="Rotate right">→</button>
      <button type="button" data-camera-tilt="1">Tilt up</button>
      <button type="button" data-camera-tilt="-1">Tilt down</button>
    </div>
    <p id="object-status" class="muted" role="status">Choose a view or orbit the model.</p>
    <p class="object-credit">${cameraCredit}</p>
  </section>`,
  css:`
    .object-study{width:min(100%,660px);margin:auto;text-align:left}
    .object-study header{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 14px;margin-block-end:12px}
    .object-study header p{color:var(--muted);font-size:12px;margin:0}
    .object-study h2{font:500 clamp(23px,5vw,42px)/1.06 Georgia,serif;letter-spacing:-.045em;margin:0}
    .object-image{margin:0;position:relative;display:grid;place-items:center;height:clamp(170px,49vw,300px);overflow:hidden;background:#343633;border-radius:7px}
    .object-image img,.object-image canvas{width:100%;height:100%;position:absolute;inset:0;object-fit:contain}
    .object-image img{padding:12px}.object-image canvas{touch-action:pan-y;cursor:grab}
    .object-image canvas:active{cursor:grabbing}
    .object-controls{display:flex;flex-wrap:wrap;gap:5px;margin-block-start:8px}
    .object-controls button{min-height:44px;padding:4px 11px;border-radius:5px;font-size:13px}
    .object-controls button[aria-pressed=true],#object-orbit{background:var(--ink);color:var(--bg)}
    #object-status,.object-credit{font-size:11px;line-height:1.4;margin:8px 0 0}
    .object-credit a{color:var(--muted);text-underline-offset:3px}
    [data-compact=true] .object-image{height:180px}
  `,
  setup:function(){
    const canvas=$('#object-canvas'),poster=$('#object-poster'),orbit=$('#object-orbit');
    const controls=$('#object-rotation'),status=$('#object-status');
    const viewButtons=$$('[data-camera-view]');
    const initialPoster=poster.src;
    const views=Object.fromEntries(viewButtons.map(button=>[button.dataset.cameraView,button.dataset.poster]));
    const controller=new AbortController(),options={signal:controller.signal};
    const listen=(target,event,handler)=>target.addEventListener(event,handler,options);
    let renderer=null,loading=false,available=true,mode='poster',yaw=-.52,pitch=.19,drag=null,observer=null,frame=0;
    const angles={front:[0,0],side:[-Math.PI/2,0],top:[0,Math.PI/2]};
    function draw(){
      if(frame||mode!=='orbit'||!renderer)return;
      frame=requestAnimationFrame(()=>{frame=0;if(mode==='orbit')renderer.draw(yaw,pitch);});
    }
    function showPoster(view){
      mode='poster';
      canvas.hidden=controls.hidden=true;
      poster.src=views[view]||initialPoster;
      poster.alt=view?view[0].toUpperCase()+view.slice(1)+' view of the vintage camera':'A vintage camera with a three-lens turret';
      poster.hidden=false;
      viewButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.cameraView===view)));
    }
    function setView(view){
      [yaw,pitch]=angles[view];
      if(mode==='orbit')draw();else showPoster(view);
      viewButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.cameraView===view)));
      status.textContent=view[0].toUpperCase()+view.slice(1)+' view.';
    }
    function rotate(horizontal,vertical,speak=false){
      yaw+=horizontal;
      pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,pitch+vertical));
      viewButtons.forEach(button=>button.setAttribute('aria-pressed','false'));
      if(speak)status.textContent='Orbit angle '+((Math.round(yaw*180/Math.PI)%360+360)%360)+'°, tilt '+Math.round(pitch*180/Math.PI)+'°.';
      draw();
    }
    async function open(){
      if(loading||!available)return;
      if(mode==='orbit'){
        showPoster();
        orbit.textContent='Orbit in 3D';
        status.textContent='Static camera preview.';
        return;
      }
      loading=true;
      orbit.setAttribute('aria-disabled','true');
      status.textContent='Preparing the 3D model…';
      try{
        renderer??=await prepareRenderer();
        if(controller.signal.aborted){renderer.release();return;}
        mode='orbit';
        canvas.hidden=controls.hidden=false;
        poster.hidden=true;
        orbit.textContent='Close orbit';
        status.textContent='Drag to orbit, or use the rotation buttons.';
        draw();
      }catch{
        if(controller.signal.aborted)return;
        available=false;
        showPoster();
        status.textContent='Interactive 3D is unavailable. The three still views are available.';
      }finally{
        loading=false;
        if(available)orbit.removeAttribute('aria-disabled');
      }
    }
    async function prepareRenderer(){
      const gl=canvas.getContext('webgl',{alpha:true,antialias:true});
      if(!gl||typeof DecompressionStream!=='function')throw new Error('3D unavailable');
      const model=JSON.parse($('#object-mesh').textContent);
      const texture=new Image();
      texture.src=model.texture;
      const groups=await Promise.all(model.groups.map(async part=>{
        const bytes=Uint8Array.from(atob(part.data),char=>char.charCodeAt(0));
        const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
        return {...part,bytes:await new Response(stream).arrayBuffer()};
      }));
      await texture.decode();
      if(controller.signal.aborted)throw new Error('Disposed');

      const shaders=[],buffers=[];
      function shader(type,source){
        const node=gl.createShader(type);
        shaders.push(node);
        gl.shaderSource(node,source);
        gl.compileShader(node);
        if(!gl.getShaderParameter(node,gl.COMPILE_STATUS))throw new Error('Shader unavailable');
        return node;
      }
      const program=gl.createProgram(),map=gl.createTexture();
      function release(){
        buffers.forEach(buffer=>gl.deleteBuffer(buffer));
        shaders.forEach(item=>gl.deleteShader(item));
        gl.deleteTexture(map);
        gl.deleteProgram(program);
      }
      try{
        gl.attachShader(program,shader(gl.VERTEX_SHADER,`
          attribute vec3 point, normal;
          attribute vec2 uv;
          uniform float yaw, pitch, aspect;
          varying vec2 tex;
          varying vec3 norm;
          vec3 rotate(vec3 p) {
            float c=cos(yaw), s=sin(yaw), d=cos(pitch), t=sin(pitch);
            vec3 q=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
            return vec3(q.x,d*q.y-t*q.z,t*q.y+d*q.z);
          }
          void main() {
            vec3 p=rotate(point*0.0005);
            float w=3.9-p.z;
            gl_Position=vec4(p.x*3.4/min(1.0,aspect)/max(1.0,aspect),p.y*3.4/min(1.0,aspect),w-2.8,w);
            tex=uv;
            norm=rotate(normal);
          }`));
        gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`
          precision mediump float;
          uniform sampler2D diffuse;
          uniform float glass;
          varying vec2 tex;
          varying vec3 norm;
          void main() {
            vec3 n=normalize(norm);
            float front=max(dot(n,normalize(vec3(-0.5,0.75,0.7))),0.0);
            float rim=max(dot(n,normalize(vec3(0.75,-0.15,-0.7))),0.0);
            vec3 color=texture2D(diffuse,tex).rgb;
            vec3 lit=color*(1.04+front*0.52)+rim*0.095+front*0.085;
            gl_FragColor=vec4(mix(lit,lit*0.72+vec3(0.045,0.073,0.085),glass),1.0);
          }`));
        gl.linkProgram(program);
        if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('WebGL unavailable');
        gl.useProgram(program);
        gl.bindTexture(gl.TEXTURE_2D,map);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texture);
        gl.enable(gl.DEPTH_TEST);
        function buffer(target,values){
          const ref=gl.createBuffer();
          buffers.push(ref);
          gl.bindBuffer(target,ref);
          gl.bufferData(target,values,gl.STATIC_DRAW);
          return ref;
        }
        const packed=groups.map(({vertices,indices,bytes},index)=>({
          xyz:buffer(gl.ARRAY_BUFFER,new Int16Array(bytes,0,vertices*3)),
          tex:buffer(gl.ARRAY_BUFFER,new Uint16Array(bytes,vertices*6,vertices*2)),
          nor:buffer(gl.ARRAY_BUFFER,new Int8Array(bytes,vertices*10,vertices*3)),
          faces:buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(bytes.slice(vertices*13),0,indices)),
          indices,index
        }));
        const uniform=Object.fromEntries(['yaw','pitch','aspect','glass'].map(name=>[name,gl.getUniformLocation(program,name)]));
        const attribute=Object.fromEntries(['point','normal','uv'].map(name=>[name,gl.getAttribLocation(program,name)]));
        function assign(name,resource,size,type,normalized){
          const location=attribute[name];
          gl.bindBuffer(gl.ARRAY_BUFFER,resource);
          gl.enableVertexAttribArray(location);
          gl.vertexAttribPointer(location,size,type,normalized,0,0);
        }
        function render(x,y){
          const dpr=Math.min(1.5,devicePixelRatio||1);
          const width=Math.max(1,Math.round(canvas.clientWidth*dpr)),height=Math.max(1,Math.round(canvas.clientHeight*dpr));
          if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
          gl.viewport(0,0,width,height);
          gl.clearColor(0,0,0,0);
          gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
          gl.uniform1f(uniform.yaw,x);
          gl.uniform1f(uniform.pitch,y);
          gl.uniform1f(uniform.aspect,width/height);
          packed.forEach(part=>{
            assign('point',part.xyz,3,gl.SHORT,false);
            assign('uv',part.tex,2,gl.UNSIGNED_SHORT,true);
            assign('normal',part.nor,3,gl.BYTE,true);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,part.faces);
            gl.uniform1f(uniform.glass,part.index);
            gl.drawElements(gl.TRIANGLES,part.indices,gl.UNSIGNED_SHORT,0);
          });
        }
        return {draw:render,release};
      }catch(error){release();throw error;}
    }
    viewButtons.forEach(button=>listen(button,'click',()=>setView(button.dataset.cameraView)));
    listen(orbit,'click',open);
    $$('[data-camera-step]').forEach(button=>listen(button,'click',()=>rotate(Number(button.dataset.cameraStep)*Math.PI/9,0,true)));
    $$('[data-camera-tilt]').forEach(button=>listen(button,'click',()=>rotate(0,Number(button.dataset.cameraTilt)*Math.PI/9,true)));
    listen(canvas,'pointerdown',event=>{if(event.button===0){drag={id:event.pointerId,x:event.clientX,y:event.clientY};canvas.setPointerCapture(event.pointerId);}});
    listen(canvas,'pointermove',event=>{
      if(event.pointerId!==drag?.id)return;
      rotate((event.clientX-drag.x)*.012,(event.clientY-drag.y)*.01);
      drag.x=event.clientX;drag.y=event.clientY;
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,event,()=>{drag=null;});
    listen(canvas,'webglcontextlost',()=>{
      const returnFocus=controls.contains(document.activeElement);
      available=false;showPoster();orbit.setAttribute('aria-disabled','true');orbit.textContent='3D unavailable';
      status.textContent='The graphics context closed. Choose a static view.';
      if(returnFocus)orbit.focus();
    });
    if(typeof ResizeObserver==='function'){
      observer=new ResizeObserver(draw);
      observer.observe(canvas.parentElement);
    }else listen(window,'resize',draw);
    listen(window,'retouch-visibility',event=>{if(!event.detail.paused)draw();});
    listen(window,'pagehide',event=>{
      if(event.persisted)return;
      controller.abort();observer?.disconnect();cancelAnimationFrame(frame);renderer?.release();
    });
  },
  usage:'Use a spatial viewer when the shape itself contains information. This licensed model has distinct details on its front, side, and top. Each view is also available as a still.',
  steps:['Choose Side or Top for a static view.','Choose Orbit in 3D, then drag horizontally or use the rotation buttons.','Return to a static view with Close orbit.'],
  accessibility:['The three stills have camera-view alternatives.','Every orbit action has a button and the model never spins automatically.','Touch can still scroll the surrounding page vertically.'],
  performance:['WebGL allocation, mesh decompression and texture decode begin at Orbit in 3D.','Draws occur when controls, pointer input, or the viewport change. The stills remain usable without WebGL.'],
  principles:[
    {title:'Depth follows the task',body:'Give the reader access to the sides of the object. Keep its heading, controls, and status in the regular document flow.'},
    {title:'License the source',body:'The original camera by James Ray Cock and Jenelle van Heerden is from Poly Haven. This viewer uses quantized geometry, reduced textures, and resized stills.'}
  ],
  sources:[cameraSource,'https://polyhaven.com/license','https://modelviewer.dev/examples/loading/index.html']
};

spatialCamera.html=spatialCamera.html.replace(/data-camera-view="(front|side|top)"/g,(match,view)=>match+' data-poster="'+cameraImages[view]+'"');

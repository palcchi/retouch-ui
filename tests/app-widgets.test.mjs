import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {JSDOM,VirtualConsole} from 'jsdom';
import {appWidgetDemos} from '../src/demos/app-widgets.js';

// DOM behavior checks. Browser layout, native media decoding, and visual blur
// still need rendered browser review. The media and clock shims are explicit.
function mount(id,{savedNote,storageFailure=false,rejectPlayback=false}={}){
  const demo=appWidgetDemos.find(item=>item.id===id),errors=[],actions=[];
  const output=new VirtualConsole();output.on('jsdomError',error=>{if(error.type!=='not-implemented')errors.push(error.message);});
  const dom=new JSDOM('<main id="demo-root">'+demo.html+'</main><div id="inspector"></div>',{url:'https://retouch.example/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:output});
  const w=dom.window,d=w.document,root=d.querySelector('#demo-root');
  w.matchMedia=query=>({matches:query.includes('reduced-motion'),addEventListener(){},removeEventListener(){}});
  w.Element.prototype.animate=function(){return{cancel(){},finished:Promise.resolve()};};
  let now=100000,serial=0;const timers=new Map();
  w.Date.now=()=>now;w.performance.now=()=>now;
  w.setInterval=(fn,delay)=>{const id=++serial;timers.set(id,{fn,delay,next:now+delay});return id;};
  w.clearInterval=id=>timers.delete(id);
  function advance(ms){const end=now+ms;for(let count=0;count<100000;count++){const next=[...timers.entries()].filter(([,timer])=>timer.next<=end).sort((a,b)=>a[1].next-b[1].next)[0];if(!next)break;const[id,timer]=next;now=timer.next;timer.next+=timer.delay;if(timers.has(id))timer.fn();}now=end;}
  const media=w.HTMLMediaElement.prototype;
  Object.defineProperty(media,'paused',{configurable:true,get(){return this.__paused!==false;}});
  Object.defineProperty(media,'duration',{configurable:true,get(){return this.__duration??NaN;}});
  media.play=function(){if(rejectPlayback)return Promise.reject(new Error('Playback blocked'));this.__paused=false;this.dispatchEvent(new w.Event('playing'));return Promise.resolve();};
  media.pause=function(){const wasPlaying=this.__paused===false;this.__paused=true;if(wasPlaying)this.dispatchEvent(new w.Event('pause'));};
  media.load=function(){};
  if(savedNote!==undefined)w.localStorage.setItem('retouch.app.notes.v1',savedNote);
  if(storageFailure)w.Storage.prototype.setItem=function(){throw new Error('Storage is unavailable');};
  root.addEventListener('retouch:widget-action',event=>actions.push(event.detail));
  const parent=new w.AbortController();
  w.__context={root,signal:parent.signal,announce:message=>{root.dataset.lastAnnouncement=message;}};
  w.eval('window.__cleanup=('+demo.setup.toString()+')(window.__context);');
  return{w,d,root,errors,actions,timers,advance,parent,$:selector=>root.querySelector(selector),close(){w.__cleanup();dom.window.close();}};
}
const microtask=()=>new Promise(resolve=>setTimeout(resolve,0));

test('all 12 app widgets initialize standalone and use existing local assets',async()=>{
  assert.equal(appWidgetDemos.length,12);assert.equal(new Set(appWidgetDemos.map(d=>d.id)).size,12);
  const sprite=await readFile(new URL('../assets/playground/phosphor-regular.svg',import.meta.url),'utf8');
  const symbols=new Set([...sprite.matchAll(/id="([^"]+)"/g)].map(match=>match[1]));
  for(const demo of appWidgetDemos){
    const widget=mount(demo.id);
    try{assert.deepEqual(widget.errors,[],demo.id);assert.ok(widget.root.querySelector('[data-app-widget="'+demo.id+'"]'));}
    finally{widget.close();}
    for(const match of demo.html.matchAll(/(?:src|href)="\/retouch-ui\/([^"#]+)(?:#([^"]+))?"/g)){
      await access(new URL('../'+match[1],import.meta.url));if(match[2])assert.ok(symbols.has(match[2]),demo.id+': '+match[2]);
    }
    const errors=[],console=new VirtualConsole();console.on('jsdomError',error=>errors.push(error.message));
    const dom=new JSDOM('<main id="demo-root">'+demo.html+'</main>',{url:'https://retouch.example/',runScripts:'outside-only',virtualConsole:console});
    dom.window.matchMedia=()=>({matches:true});
    dom.window.eval('('+demo.setup.toString()+')();');
    assert.deepEqual(errors,[],demo.id+' setup() without context');dom.window.close();
  }
});

test('Wi-Fi disclosure updates state, chooses a network, and restores focus',()=>{
  const t=mount('app-connectivity');try{
    const toggle=t.$('[data-tour="wifi-toggle"]');assert.equal(toggle.getAttribute('aria-checked'),'false');toggle.click();assert.equal(toggle.getAttribute('aria-checked'),'true');
    const open=t.$('[data-tour="wifi-networks"]');open.click();assert.equal(t.$('.aw-wifi-networks').hidden,false);
    t.$('[data-network="Guest"]').click();assert.equal(t.$('.aw-wifi-status').textContent,'On · Guest');assert.equal(t.d.activeElement,open);assert.equal(t.$('.aw-wifi-networks').hidden,true);
    assert.deepEqual(t.actions.map(a=>a.action),['wifi-toggle','network-open','network-select']);
    t.parent.abort();toggle.click();assert.equal(toggle.getAttribute('aria-checked'),'true','abort removes listeners');
  }finally{t.close();}
});

test('flight and task controls update the same visible progress state',()=>{
  const flight=mount('app-flight');try{flight.$('.aw-flight-board').click();assert.equal(flight.$('.aw-flight-label').textContent,'Arrival in');assert.equal(flight.$('[role="progressbar"]').getAttribute('aria-valuenow'),'54');flight.$('.aw-flight-board').click();assert.equal(flight.$('.aw-flight-label').textContent,'Departure in');}finally{flight.close();}
  const tasks=mount('app-tasks');try{tasks.$('[data-task="wireframes"]').click();assert.equal(tasks.$('.aw-task-count').textContent,'2 / 3');assert.equal(tasks.$('progress').value,2);tasks.$('[data-task="desk"]').click();assert.equal(tasks.$('.aw-task-count').textContent,'1 / 3');}finally{tasks.close();}
});

test('real focus countdown survives a DOM move, pauses, completes, and cleans up',()=>{
  const t=mount('app-focus');try{
    const duration=t.$('.aw-focus-duration');duration.value='1';duration.dispatchEvent(new t.w.Event('change'));t.$('[data-tour="focus-start"]').click();t.advance(5100);assert.equal(t.$('[role="timer"]').textContent,'00:55');
    const original=t.root;t.d.querySelector('#inspector').append(original);t.advance(5000);assert.equal(t.$('[role="timer"]').textContent,'00:50');
    t.$('[data-tour="focus-start"]').click();t.advance(10000);assert.equal(t.$('[role="timer"]').textContent,'00:50');
    t.$('[data-tour="focus-start"]').click();t.advance(51000);assert.equal(t.$('[role="timer"]').textContent,'00:00');assert.equal(t.$('.aw-focus-status').textContent,'Complete');assert.equal(t.timers.size,0);
    t.$('[data-tour="focus-reset"]').click();assert.equal(t.$('[role="timer"]').textContent,'01:00');t.$('[data-tour="focus-start"]').click();t.parent.abort();assert.equal(t.timers.size,0);
  }finally{t.close();}
});

test('walk and meeting timers stop when paused, left, or disposed',()=>{
  const walk=mount('app-activity');try{walk.$('.aw-walk-start').click();walk.advance(3000);assert.equal(walk.$('.aw-walk-time').textContent,'32:03');walk.$('.aw-walk-start').click();walk.advance(5000);assert.equal(walk.$('.aw-walk-time').textContent,'32:03');assert.equal(walk.timers.size,0);}finally{walk.close();}
  const meeting=mount('app-meeting');try{meeting.$('.aw-mic-button').click();assert.equal(meeting.$('.aw-mic-button').getAttribute('aria-pressed'),'false');meeting.$('.aw-meeting-join').click();meeting.advance(3000);assert.equal(meeting.$('.aw-meeting-status').textContent,'Local room · 00:03');meeting.$('.aw-camera-button').click();assert.equal(meeting.$('.aw-camera-button').getAttribute('aria-pressed'),'false');meeting.$('.aw-meeting-join').click();assert.equal(meeting.$('.aw-meeting-status').textContent,'Ready when you are');assert.equal(meeting.timers.size,0);}finally{meeting.close();}
});

test('weather day and unit changes update every visible temperature',()=>{
  const t=mount('app-weather');try{t.$('[data-weather-day="1"]').click();assert.equal(t.$('.aw-weather-temperature').textContent,'15°');assert.equal(t.$('.aw-weather-condition').textContent,'Light rain');t.$('.aw-weather-unit').click();assert.equal(t.$('.aw-weather-temperature').textContent,'59°');assert.equal(t.$('.aw-weather-range').textContent,'H: 63° · L: 52°');assert.equal(t.$('[data-weather-day="0"] strong').textContent,'64°');assert.equal(t.$('[data-weather-day="1"]').getAttribute('aria-pressed'),'true');}finally{t.close();}
});

test('calendar starts incomplete, marks a day, and preserves keyboard focus',()=>{
  const t=mount('app-calendar');try{
    const complete=t.$('[data-tour="calendar-complete"]');assert.equal(complete.getAttribute('aria-pressed'),'false');const initial=t.$('[data-date][aria-pressed="true"]').dataset.date;
    complete.click();assert.equal(complete.getAttribute('aria-pressed'),'true');assert.equal(t.$('[data-date="'+initial+'"]').dataset.complete,'true');
    const current=t.$('[data-date][aria-pressed="true"]');current.focus();current.dispatchEvent(new t.w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));assert.notEqual(t.d.activeElement.dataset.date,initial);assert.equal(t.d.activeElement.getAttribute('aria-pressed'),'true');
    t.d.activeElement.dispatchEvent(new t.w.KeyboardEvent('keydown',{key:'PageDown',bubbles:true,cancelable:true}));assert.equal(t.d.activeElement.getAttribute('aria-pressed'),'true');assert.equal(t.root.querySelectorAll('[data-date][tabindex="0"]').length,1);
  }finally{t.close();}
});

test('audio emits play only after playback succeeds and supports real media controls',async()=>{
  const blocked=mount('app-music',{rejectPlayback:true});try{blocked.$('.aw-audio-play').click();await microtask();assert.equal(blocked.actions.some(a=>a.action==='play'),false);assert.match(blocked.$('.aw-music-status').textContent,/Unable to play/);assert.equal(blocked.$('.aw-audio-play').disabled,false);}finally{blocked.close();}
  const t=mount('app-music');try{
    const audio=t.$('audio');audio.__duration=10.031;audio.dispatchEvent(new t.w.Event('loadedmetadata'));assert.equal(t.$('.aw-audio-seek').disabled,false);assert.equal(t.$('.aw-audio-seek').max,'10.031');
    t.$('[data-tour="music-play"]').click();await microtask();assert.equal(t.actions.at(-1).action,'play');assert.equal(t.$('.aw-audio-play').getAttribute('aria-label'),'Pause sample melody');
    t.$('.aw-audio-seek').value='4.5';t.$('.aw-audio-seek').dispatchEvent(new t.w.Event('input'));t.$('.aw-audio-seek').dispatchEvent(new t.w.Event('change'));assert.equal(audio.currentTime,4.5);assert.equal(t.$('.aw-audio-current').textContent,'0:04');
    t.$('.aw-audio-play').click();assert.equal(audio.paused,true);
    t.$('.aw-audio-next').click();assert.match(audio.getAttribute('src'),/field-notes\.mp3$/);assert.equal(audio.currentTime,0);assert.equal(audio.paused,true);
    t.$('.aw-audio-previous').click();assert.match(audio.getAttribute('src'),/audio-preview\.mp3$/);
    t.parent.abort();assert.equal(audio.hasAttribute('src'),false);
  }finally{t.close();}
});

test('team profile return and bounded charging keep controls honest',()=>{
  const team=mount('app-team');try{const row=team.$('[data-profile="tara"]');row.click();assert.equal(team.$('.aw-team-profile-name').textContent,'Tara Monzo');assert.equal(team.$('.aw-team-list').hidden,true);team.$('.aw-team-back').click();assert.equal(team.d.activeElement,row);assert.equal(team.$('.aw-team-list').hidden,false);}finally{team.close();}
  const charge=mount('app-charging');try{charge.$('[role="switch"]').click();charge.advance(5000);assert.equal(charge.$('[role="progressbar"]').getAttribute('aria-valuenow'),'73');charge.$('[role="switch"]').click();charge.advance(5000);assert.equal(charge.$('[role="progressbar"]').getAttribute('aria-valuenow'),'73');charge.$('[role="switch"]').click();charge.advance(60000);assert.equal(charge.$('[role="progressbar"]').getAttribute('aria-valuenow'),'100');assert.equal(charge.$('.aw-charge-status').textContent,'Fully charged');assert.equal(charge.timers.size,0);}finally{charge.close();}
});

test('notes restore saved text and preserve edits after a failed save',()=>{
  const saved=mount('app-notes',{savedNote:'A note from yesterday.'});try{assert.equal(saved.$('textarea').value,'A note from yesterday.');saved.$('textarea').value='Ready for tomorrow.';saved.$('textarea').dispatchEvent(new saved.w.Event('input'));saved.$('.aw-note-save').click();assert.equal(saved.w.localStorage.getItem('retouch.app.notes.v1'),'Ready for tomorrow.');assert.equal(saved.$('.aw-note-status').textContent,'Saved locally');}finally{saved.close();}
  const failed=mount('app-notes',{storageFailure:true});try{failed.$('textarea').value='Do not lose this work.';failed.$('textarea').dispatchEvent(new failed.w.Event('input'));failed.$('.aw-note-save').click();assert.equal(failed.$('textarea').value,'Do not lose this work.');assert.equal(failed.$('.aw-note-save').disabled,false);assert.equal(failed.$('.aw-note-status').textContent,'Could not save');assert.equal(failed.actions.at(-1).success,false);}finally{failed.close();}
});

test('all widget versions use live content, expose selection, and stop reacting after disposal',()=>{
  for(const demo of appWidgetDemos){
    const t=mount(demo.id);try{
      assert.equal(demo.variants.length,3,demo.id);
      const card=t.$('[data-app-widget]'),body=t.$('.aw-body'),originalChildren=[...body.children];
      const controls=[...t.root.querySelectorAll('[data-aw-variant-choice]')];
      for(const control of controls){
        control.click();
        assert.equal(card.dataset.awVariant,control.dataset.awVariantChoice);
        assert.equal(control.getAttribute('aria-pressed'),'true');
        assert.equal(controls.filter(button=>button.getAttribute('aria-pressed')==='true').length,1);
        assert.deepEqual([...body.children],originalChildren,'version changes preserve the live child nodes');
      }
      assert.equal(t.actions.at(-1).action,'variant-change');
      assert.equal(t.actions.at(-1).id,demo.id);
      controls[2].dispatchEvent(new t.w.KeyboardEvent('keydown',{key:'Home',bubbles:true,cancelable:true}));
      assert.equal(t.d.activeElement,controls[0]);assert.equal(card.dataset.awVariant,controls[0].dataset.awVariantChoice);
      t.parent.abort();controls[1].click();
      assert.equal(card.dataset.awVariant,controls[0].dataset.awVariantChoice,'disposed versions cannot mutate the view');
      assert.deepEqual(t.errors,[]);
    }finally{t.close();}
  }
});

test('changing versions keeps an edited note, selected network, and active countdown',()=>{
  const note=mount('app-notes');try{
    const input=note.$('textarea');input.value='One idea, three useful compositions.';input.dispatchEvent(new note.w.Event('input'));
    note.$('[data-aw-variant-choice="journal"]').click();note.$('[data-aw-variant-choice="index"]').click();
    assert.equal(note.$('textarea'),input);assert.equal(input.value,'One idea, three useful compositions.');
    note.$('.aw-note-save').click();assert.equal(note.w.localStorage.getItem('retouch.app.notes.v1'),input.value);
  }finally{note.close();}
  const wifi=mount('app-connectivity');try{
    wifi.$('.aw-wifi-open').click();wifi.$('[data-network="Guest"]').click();wifi.$('[data-aw-variant-choice="radar"]').click();
    assert.equal(wifi.$('.aw-wifi-status').textContent,'On · Guest');assert.equal(wifi.$('[role="switch"]').getAttribute('aria-checked'),'true');
  }finally{wifi.close();}
  const focus=mount('app-focus');try{
    focus.$('.aw-focus-duration').value='1';focus.$('.aw-focus-duration').dispatchEvent(new focus.w.Event('change'));
    const timer=focus.$('[role="timer"]');focus.$('[data-tour="focus-start"]').click();focus.advance(10000);
    focus.$('[data-aw-variant-choice="session"]').click();focus.advance(5000);
    assert.equal(focus.$('[role="timer"]'),timer);assert.equal(timer.textContent,'00:45');assert.equal(focus.timers.size,1);
    assert.equal(focus.root.querySelectorAll('.aw-focus-segments [data-elapsed="true"]').length,5);
    focus.$('[data-aw-variant-choice="dial"]').click();assert.equal(focus.$('[data-app-widget]').style.getPropertyValue('--aw-focus-value'),'75');
  }finally{focus.close();}
});

test('audio and charging visual versions follow the same media position and battery value',async()=>{
  const music=mount('app-music');try{
    const audio=music.$('audio');audio.__duration=10;audio.dispatchEvent(new music.w.Event('loadedmetadata'));
    music.$('.aw-audio-play').click();await microtask();music.$('[data-aw-variant-choice="wave"]').click();
    music.$('.aw-audio-seek').value='5';music.$('.aw-audio-seek').dispatchEvent(new music.w.Event('input'));
    assert.equal(music.$('audio'),audio);assert.equal(audio.paused,false);assert.equal(audio.currentTime,5);
    assert.equal(music.root.querySelectorAll('.aw-music-wave [data-played="true"]').length,16);
    music.$('[data-aw-variant-choice="studio"]').click();assert.equal(audio.currentTime,5);assert.equal(audio.paused,false);
  }finally{music.close();}
  const charging=mount('app-charging');try{
    charging.$('[role="switch"]').click();charging.advance(5000);charging.$('[data-aw-variant-choice="cells"]').click();
    assert.equal(charging.root.querySelectorAll('[data-charge-cell][data-filled="true"]').length,7);
    assert.equal(charging.$('[role="progressbar"]').getAttribute('aria-valuenow'),'73');assert.equal(charging.timers.size,1);
    charging.$('[data-aw-variant-choice="battery"]').click();assert.equal(charging.$('.aw-charge-fill').style.width,'73%');
  }finally{charging.close();}
});

test('calendar planner retains completion and keeps the selected week available to keyboard navigation',()=>{
  const t=mount('app-calendar');try{
    t.$('[data-tour="calendar-complete"]').click();const date=t.$('[data-date][aria-pressed="true"]').dataset.date;
    t.$('[data-aw-variant-choice="planner"]').click();
    assert.equal(t.$('[data-date="'+date+'"]').dataset.complete,'true');
    assert.equal(t.$('[data-date="'+date+'"]').closest('[role="row"]').dataset.currentWeek,'true');
    t.$('[data-calendar-week="1"]').click();const next=t.$('[data-date][aria-pressed="true"]');
    assert.notEqual(next.dataset.date,date);assert.equal(next.closest('[role="row"]').dataset.currentWeek,'true');
    next.focus();next.dispatchEvent(new t.w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
    assert.equal(t.d.activeElement.getAttribute('aria-pressed'),'true');assert.equal(t.d.activeElement.closest('[role="row"]').dataset.currentWeek,'true');
    t.$('[data-aw-variant-choice="heatmap"]').click();assert.ok(Number(t.$('.aw-calendar-total').textContent)>=1);
  }finally{t.close();}
});

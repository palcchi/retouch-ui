import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {bindComponentSource,implementationPreviewURL,implementationTargets,renderComponentSource} from '../src/implementation-targets.js';

const revision='abcdef123456';
function fixture(example='custom-select') {
  const dom=new JSDOM('<meta name="retouch-build" content="'+revision+'"><main>'+renderComponentSource({id:example,title:'Example'})+'</main>',{url:'https://retouch.example/'});
  const {window}=dom,panel=window.document.querySelector('main'),pending=new Map();
  const find=selector=>panel.querySelector(selector);
  window.fetch=url=>new Promise(resolve=>pending.set(url,resolve));
  bindComponentSource(panel,{copy(){},webSource:()=>'<button>Original preview</button>'});
  return {find,close:()=>window.close(),async select(id,response=true) {
    const select=find('[data-source-stack]');select.value=id;select.dispatchEvent(new window.Event('change'));
    if(id==='web'||!response)return;
    await this.resolve(id);
  },async resolve(id,valid=true) {
    pending.get('./implementations/'+id+'/source.json?v='+revision)({ok:true,json:async()=>({
      target:valid?id:'wrong-target',demos:[{id:example,entry:'Component',files:['Component']}],files:[{path:'Component',content:id+' source'}]
    })});
    await new Promise(resolve=>setImmediate(resolve));
  }};
}

test('an example without a framework port makes its HTML-only coverage explicit',()=>{
  const h=fixture('accordion');
  try{
    assert.equal(h.find('[data-source-stack]'),null);
    assert.match(h.find('[data-source-context]').textContent,/currently ships as HTML, CSS and JavaScript/);
    assert.match(h.find('[data-source-context] a').textContent,/4 patterns/);
    assert.equal(h.find('[data-source-preview]').hidden,true);
  }finally{h.close();}
});

test('source links open the compiled preview of the chosen web project and never imply a native browser preview',async()=>{
  const h=fixture();
  try{
    const preview=h.find('[data-source-preview]');
    for(const target of implementationTargets){
      await h.select(target.id);
      assert.equal(h.find('[data-source-code]').textContent,target.id+' source');
      if(target.family==='web'){
        assert.equal(preview.hidden,false);
        assert.equal(preview.getAttribute('href'),implementationPreviewURL(target.id,'custom-select',revision));
        assert.match(h.find('[data-source-context]').textContent,/same task-assignment design and controls/);
      }else{
        assert.equal(preview.hidden,true);
        assert.equal(preview.hasAttribute('href'),false);
        assert.match(h.find('[data-source-context]').textContent,/platform tools and read its validation notes/);
      }
    }
    await h.select('web');
    assert.equal(preview.hidden,true);
    assert.match(h.find('[data-source-context]').textContent,/reproduces the Library preview/);
  }finally{h.close();}
});

test('a loading, stale or invalid source cannot retain a different implementation preview link',async()=>{
  const h=fixture('study-layout');
  try{
    const preview=h.find('[data-source-preview]');
    await h.select('react-ts');assert.equal(preview.hidden,false);
    await h.select('vue',false);assert.equal(preview.hidden,true);
    assert.equal(preview.hasAttribute('href'),false);
    await h.select('svelte',false);await h.resolve('svelte');await h.resolve('vue');
    assert.equal(preview.getAttribute('href'),implementationPreviewURL('svelte','study-layout',revision));
    assert.equal(h.find('[data-source-code]').textContent,'svelte source');
    assert.match(h.find('[data-source-context]').textContent,/composition can differ/);
    await h.select('nextjs',false);await h.resolve('nextjs',false);
    assert.equal(preview.hidden,true);
    assert.equal(preview.hasAttribute('href'),false);
    assert.match(h.find('[data-source-status]').textContent,/could not load/);
  }finally{h.close();}
});

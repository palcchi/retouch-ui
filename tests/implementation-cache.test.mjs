import test from 'node:test';
import assert from 'node:assert/strict';
import {implementationAssetURL,implementationPreviewURL,implementationTargets} from '../src/implementation-targets.js';

test('a fresh gallery revision requests matching uncached preview, source, and download URLs',()=>{
  const revision='abcdef123456';
  for(const target of implementationTargets){
    const preview=implementationPreviewURL(target.id,'custom-select',revision);
    if(target.family==='native'){assert.equal(preview,null);continue;}
    const url=new URL(preview,'https://palcchi.github.io/retouch-ui/');
    assert.equal(url.searchParams.get('v'),revision);
    if(target.id==='nextjs')assert.equal(url.pathname,'/retouch-ui/implementations/nextjs/examples/custom-select/');
    else assert.equal(url.searchParams.get('example'),'custom-select');
  }
  assert.equal(implementationAssetURL('./implementations/react-ts/source.json',revision),'./implementations/react-ts/source.json?v='+revision);
  assert.equal(implementationAssetURL('./downloads/retouch-react-ts.zip',revision),'./downloads/retouch-react-ts.zip?v='+revision);
});

test('source development keeps ordinary URLs and unknown revisions cannot become query content',()=>{
  const path='./implementations/vue/?example=study-layout';
  assert.equal(implementationAssetURL(path),path);
  assert.equal(implementationAssetURL(path,'bad&example=other'),path);
  assert.equal(implementationPreviewURL('unknown','custom-select','abcdef123456'),null);
});

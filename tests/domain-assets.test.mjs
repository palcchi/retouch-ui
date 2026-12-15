import test from 'node:test';
import assert from 'node:assert/strict';
import {demos} from '../src/catalog.js';
import {buildDemoDocument} from '../src/runtime.js';
import {playgroundAssetRoot,publicAssetRoot,resolveDemoAssets} from '../src/playground-assets.js';
test('host asset URLs follow the current site root, including a repository subpath',()=>{
 for(const base of ['https://retouch.valliant.works/','https://palcchi.github.io/retouch-ui/','http://localhost:4173/']){
  assert.equal(playgroundAssetRoot(base+'src/playground-assets.js?v=abc'),base+'assets/playground/');
 }
 assert.equal(resolveDemoAssets('https://palcchi.github.io/retouch-ui/assets/playground/weather-landscape.webp',publicAssetRoot),publicAssetRoot+'weather-landscape.webp');
});
test('all preview and standalone examples resolve legacy asset references without a hardcoded repository path',()=>{
 for(const demo of demos){
  for(const settings of [{assetRoot:publicAssetRoot},{standalone:true},{standalone:true,assetRoot:'../assets/playground/'}]){
   const html=buildDemoDocument(demo,settings);
   assert.doesNotMatch(html,/\/retouch-ui\/assets\/playground\//,demo.id);
   assert.doesNotMatch(html,/<base href="https:\/\/palcchi\.github\.io/);
  }
 }
});

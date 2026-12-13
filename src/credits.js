import {icon} from './icons.js';

const home='https://palcchi.github.io/retouch-ui/';
const repo='https://github.com/palcchi/retouch-ui';
const html='<a href="'+home+'">Built with Retouch UI</a>';
const markdown='Built with [Retouch UI]('+home+').';
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function renderCredits(){
  return '<header class="prose-head"><span class="eyebrow">CREDITS & REUSE</span><h1>Credit where it belongs.</h1><p>Retouch UI brings together original components, practical design guidance, and credited public assets. Keep their sources visible when you build on them.</p></header>'+
    '<section class="credits-example" aria-labelledby="credit-heading"><div><span class="eyebrow">ONE CREDIT, IN THE RIGHT PLACE</span><h2 id="credit-heading">Built with <a href="'+home+'">Retouch UI</a></h2><p>Place a readable, linked credit in your product footer or an accessible About or Credits screen. A single product-level credit covers the Retouch UI components you use.</p></div><a class="button" href="./ATTRIBUTION.md" target="_blank" rel="noopener">Attribution guide '+icon('external')+'</a></section>'+
    '<div class="credits-snippets"><section class="prompt-box"><header><h3>For your interface</h3><button class="icon-button" data-copy="'+escape(html)+'" aria-label="Copy HTML credit">'+icon('copy')+'</button></header><pre><code>'+escape(html)+'</code></pre></section><section class="prompt-box"><header><h3>For your README</h3><button class="icon-button" data-copy="'+escape(markdown)+'" aria-label="Copy Markdown credit">'+icon('copy')+'</button></header><pre><code>'+escape(markdown)+'</code></pre></section></div>'+
    '<div class="guide-grid credits-guide"><section class="guide-block"><h2>Original Retouch UI work</h2><p>The original component code, examples, documentation, and skill are shared under the <a href="./LICENSE" target="_blank" rel="noopener">Retouch UI Attribution License 1.0</a>. Preserve the copyright and license notices and include the required credit when distributing a product that incorporates the material.</p><p>Libraries and redistributed skills carry the credit in their README or documentation. The skill also asks for a project acknowledgement when it materially contributes to an implementation.</p><a class="text-link" href="./NOTICE" target="_blank" rel="noopener">Read the project notice '+icon('external')+'</a></section><section class="guide-block"><h2>Keep every source intact</h2><p>Retouch UI attribution sits alongside the notices for fonts, icons, photographs, and audio. Those creators retain their own licenses and credit requirements.</p><p>References to Apple, Framer, Magic UI, and other products describe design influences or documented techniques. They do not imply ownership, endorsement, or affiliation.</p><a class="text-link" href="./docs/asset-credits.md" target="_blank" rel="noopener">Full asset provenance '+icon('external')+'</a></section></div>'+
    '<section class="docs-body credits-inventory"><h2>Made possible by</h2><table><thead><tr><th>Source</th><th>Used for</th><th>Notice</th></tr></thead><tbody>'+[
      ['Retouch UI','Original interface, examples, Pip, and design skill','./LICENSE','Attribution License'],
      ['Geist by Vercel','Interface typography','./licenses/Geist.txt','SIL Open Font License'],
      ['Phosphor Icons','Utility icon symbols','./licenses/Phosphor-Icons-MIT.txt','MIT'],
      ['Microsoft Fluent Emoji','Retained sample avatars','./licenses/Fluent-Emoji-MIT.txt','MIT'],
      ['Simon Joseph / Unsplash','Alpine weather photograph','./licenses/Unsplash-notice.txt','Unsplash License'],
      ['Samplelib','Short audio preview','./licenses/Samplelib-notice.txt','Sample-use notice']
    ].map(([name,use,url,label])=>'<tr><td>'+name+'</td><td>'+use+'</td><td><a href="'+url+'" target="_blank" rel="noopener">'+label+' '+icon('external')+'</a></td></tr>').join('')+'</tbody></table><p>Exact asset paths, hashes, sources, and modifications are recorded in the <a href="./assets/playground/manifest.json" target="_blank" rel="noopener">asset manifest</a>.</p><a class="button" href="'+repo+'" target="_blank" rel="noopener">View the repository '+icon('github')+'</a></section>';
}

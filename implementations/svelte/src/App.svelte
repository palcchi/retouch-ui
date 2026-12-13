<script lang="ts">
  import { onMount } from 'svelte';
  import { exampleIds, examples, type ExampleId, type ThemeChoice } from './data';
  import ThemeSystem from './components/ThemeSystem.svelte';
  import { connectPreviewBridge } from './previewBridge';
  import LayoutStudy from './components/LayoutStudy.svelte';
  import CustomSelect from './components/CustomSelect.svelte';
  import MorphStudy from './components/MorphStudy.svelte';
  let active = $state<ExampleId>('theme-system'), choice = $state<ThemeChoice>('system'), systemDark = $state(false);
  const resolved = $derived(choice === 'system' ? systemDark ? 'dark' : 'light' : choice), detail = $derived(examples[active]);
  onMount(() => {
    const media = matchMedia('(prefers-color-scheme: dark)'), update = () => { systemDark = media.matches; };
    const read = () => { const value = new URLSearchParams(location.search).get('example'); if (exampleIds.includes(value as ExampleId)) active = value as ExampleId; };
    try { const value = localStorage.getItem('retouch-starter-theme'); if (value === 'light' || value === 'dark' || value === 'system') choice = value; } catch { /* Optional persistence. */ }
    update(); read(); media.addEventListener('change', update); addEventListener('popstate', read);
    const disconnect = connectPreviewBridge(value => { choice = value; });
    return () => { media.removeEventListener('change', update); removeEventListener('popstate', read); disconnect(); };
  });
  $effect(() => { document.documentElement.dataset.theme = resolved; });
  function choose(value: ThemeChoice) { choice = value; try { localStorage.setItem('retouch-starter-theme', value); } catch { /* In-memory choice remains available. */ } }
  function navigate(id: ExampleId) { active = id; const url = new URL(location.href); url.searchParams.set('example', id); history.pushState(null, '', url); }
  function label(id: ExampleId) { return id === 'theme-system' ? 'Appearance' : id === 'study-layout' ? 'Layout' : id === 'custom-select' ? 'Dropdown' : 'Morph'; }
</script>

<div class="app-shell"><header class="site-header"><a class="wordmark" href="https://palcchi.github.io/retouch-ui/">retouch ui</a><span class="framework-label">Svelte + TypeScript</span><button type="button" class="theme-toggle" aria-label={'Switch to ' + (resolved === 'dark' ? 'light' : 'dark') + ' theme'} onclick={() => choose(resolved === 'dark' ? 'light' : 'dark')}>{resolved === 'dark' ? '☀' : '☾'}</button></header>
  <nav class="example-nav" aria-label="Starter examples">{#each exampleIds as id}<button type="button" aria-current={active === id ? 'page' : undefined} onclick={() => navigate(id)}>{label(id)}</button>{/each}</nav>
  <main><div class="page-heading"><span class="eyebrow">{detail.category}</span><h1>{detail.title}</h1><p>{detail.description}</p></div><div class="demo-stage">{#if active === 'theme-system'}<ThemeSystem {choice} {resolved} onchange={choose} />{:else if active === 'study-layout'}<LayoutStudy />{:else if active === 'custom-select'}<CustomSelect />{:else}<MorphStudy />{/if}</div></main>
  <footer class="site-footer"><a href="https://palcchi.github.io/retouch-ui/">Built with Retouch UI</a><span>Four considered examples. Make them your own.</span></footer>
</div>

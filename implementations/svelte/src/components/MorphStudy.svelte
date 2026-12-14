<script lang="ts">
  import { onMount, onDestroy, tick } from 'svelte';
  import { morphSurface } from '../motion';
  const id = $props.id();
  let stage = $state<'closed' | 'editing' | 'created'>('closed'), title = $state(''), note = $state(''), count = $state(0), error = $state('');
  let surface: HTMLDivElement, trigger: HTMLButtonElement, input: HTMLInputElement, done: HTMLButtonElement, animation: Animation | null = null, version = 0;
  async function show(next: 'closed' | 'editing' | 'created') { const token = ++version, before = surface?.getBoundingClientRect(); animation?.cancel(); stage = next; await tick(); if (token !== version) return; if (surface && before) animation = morphSurface(surface, before); (next === 'editing' ? input : next === 'created' ? done : trigger)?.focus({ preventScroll: true }); }
  function submit(event: SubmitEvent) { event.preventDefault(); if (!title.trim()) { error = 'Give your component a name.'; input?.focus(); return; } error = ''; count++; show('created'); }
  function keydown(event: KeyboardEvent) { if (event.key === 'Escape' && stage !== 'closed') { event.preventDefault(); event.stopPropagation(); show('closed'); } }
  onMount(() => { const media = matchMedia('(prefers-reduced-motion: reduce)'), stop = () => { if (media.matches) animation?.cancel(); }; media.addEventListener('change', stop); return () => media.removeEventListener('change', stop); });
  onDestroy(() => { version++; animation?.cancel(); });
</script>

<svelte:window onkeydown={event => { if (surface?.contains(event.target as Node)) keydown(event); }} />

<section class="specimen morph-specimen" aria-label="Local component composer"><div class="specimen-heading"><span class="eyebrow">From a thought to a draft</span><span class="subtle-chip">{count ? count + (count === 1 ? ' draft' : ' drafts') : 'Your next idea'}</span></div><div class="morph-intro"><span class="idea-spark" aria-hidden="true">✳</span><h2>Leave a little room<br />for what comes next.</h2><p>Start small. The space will follow.</p></div>
  <div bind:this={surface} class="morph-surface" data-state={stage}>
    <button bind:this={trigger} type="button" class="morph-trigger" hidden={stage !== 'closed'} aria-expanded={stage !== 'closed'} aria-controls={id + '-form'} onclick={() => show('editing')}><span aria-hidden="true">＋</span>Create a component</button>
    <form novalidate id={id + '-form'} hidden={stage !== 'editing'} class="morph-form" onsubmit={submit}><div class="section-heading"><div><span class="eyebrow">Local draft</span><h3>Make room for an idea.</h3></div><button type="button" class="icon-button" aria-label="Close composer" onclick={() => show('closed')}>×</button></div><label class="field-label" for={id + '-title'}>Component name</label><input bind:this={input} id={id + '-title'} name="title" required maxlength="60" bind:value={title} placeholder="A thoughtful notification" aria-invalid={!!error} aria-describedby={error ? id + '-error' : undefined} oninput={() => { error = ''; }} /><label class="field-label" for={id + '-note'}>A little context <span>Optional</span></label><textarea id={id + '-note'} name="note" rows="3" maxlength="160" bind:value={note} placeholder="What should it help someone do?"></textarea><p id={id + '-error'} class="field-error" role="alert" hidden={!error}>{error}</p><div class="form-actions"><span>Saved only in this visit</span><button type="submit" class="primary-button">Create draft <span aria-hidden="true">↗</span></button></div></form>
    <div class="morph-success" hidden={stage !== 'created'}><span class="success-mark" aria-hidden="true">✓</span><span class="eyebrow">A good beginning</span><h3>Draft created.</h3><p>{title.trim()}</p><button bind:this={done} type="button" class="primary-button" onclick={() => show('closed')}>Done</button></div>
  </div><p class="quiet-note" role="status">{stage === 'closed' ? title ? 'Your unfinished idea is still here. Reopen to continue.' : 'Open. Compose. Return.' : stage === 'created' ? 'Your draft is created locally. Nothing was sent.' : 'Close or press Escape. Your text stays with you.'}</p>
</section>

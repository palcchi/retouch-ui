<script lang="ts">
  import { onDestroy, tick } from 'svelte';
  import { people } from '../data';
  const id = $props.id();
  let trigger: HTMLButtonElement, popup = $state<HTMLDivElement>(), selected = $state(people[0].id), open = $state(false), empty = $state(false), active = $state(0), position = $state('');
  const choices = $derived(empty ? [] : people), enabled = $derived(choices.map((person, index) => person.disabled ? -1 : index).filter(index => index >= 0)), person = $derived(people.find(item => item.id === selected)!);
  let query = '', timer: ReturnType<typeof setTimeout> | undefined, disposed = false;
  function close() { open = false; clearTimeout(timer); query = ''; }
  function reveal() { if (open) return; active = Math.max(0, choices.findIndex(item => item.id === selected)); open = true; }
  function commit(index: number) { const next = choices[index]; if (!next || next.disabled) return; selected = next.id; close(); }
  function focusTrigger() { trigger?.focus({ preventScroll: true }); }
  $effect(() => {
    if (!open || !popup) return;
    const element = popup, controller = new AbortController(), signal = controller.signal;
    try { element.showPopover?.(); } catch { /* Fixed-position fallback. */ }
    function place() { if (!trigger) return; const viewport = visualViewport, width = viewport?.width ?? innerWidth, height = viewport?.height ?? innerHeight, left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0, anchor = trigger.getBoundingClientRect(), narrow = width < 600 || matchMedia('(pointer:coarse)').matches, popupWidth = Math.max(0, Math.min(narrow ? width - 24 : Math.max(anchor.width, 300), width - 24)), maxHeight = Math.max(0, height - 24), measured = Math.min(element.scrollHeight, maxHeight); position = `width:${popupWidth}px;max-height:${maxHeight}px;left:${narrow ? left + 12 : Math.max(left + 12, Math.min(anchor.left, left + width - popupWidth - 12))}px;top:${narrow ? top + height - measured - 12 : Math.max(top + 12, Math.min(anchor.bottom + 8, top + height - measured - 12))}px`; }
    place(); addEventListener('resize', place, { signal }); addEventListener('scroll', place, { signal, capture: true }); visualViewport?.addEventListener('resize', place, { signal }); visualViewport?.addEventListener('scroll', place, { signal }); document.addEventListener('pointerdown', event => { if (!element.contains(event.target as Node) && !trigger?.contains(event.target as Node)) close(); }, { signal });
    return () => { controller.abort(); try { element.hidePopover?.(); } catch { /* Already dismissed. */ } };
  });
  $effect(() => { const index = active; if (open) tick().then(() => { if (!disposed && open) document.getElementById(id + '-option-' + index)?.scrollIntoView({ block: 'nearest' }); }); });
  onDestroy(() => { disposed = true; clearTimeout(timer); });
  function keydown(event: KeyboardEvent) {
    if (event.key === 'Escape') { if (open) { event.preventDefault(); event.stopPropagation(); close(); } return; }
    if (event.key === 'Tab') { if (open) commit(active); close(); return; }
    if (['Enter', ' '].includes(event.key)) { event.preventDefault(); if (open) commit(active); else reveal(); return; }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) { event.preventDefault(); const wasOpen = open; reveal(); if (!enabled.length) return; let index = enabled.indexOf(active); if (event.key === 'Home') index = 0; else if (event.key === 'End') index = enabled.length - 1; else if (wasOpen) index = Math.max(0, Math.min(enabled.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1))); active = enabled[Math.max(0, index)]; return; }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) { event.preventDefault(); reveal(); clearTimeout(timer); query += event.key.toLowerCase(); timer = setTimeout(() => { query = ''; }, 650); const repeated = [...query].every(letter => letter === query[0]), needle = repeated ? query[0] : query, start = repeated ? enabled.indexOf(active) + 1 : 0; for (let step = 0; step < enabled.length; step++) { const index = enabled[(start + step) % enabled.length]; if (choices[index].name.toLowerCase().startsWith(needle)) { active = index; break; } } }
  }
  function blur(event: FocusEvent) { if (!popup?.contains(event.relatedTarget as Node)) close(); }
  function optionKey(event: KeyboardEvent, index: number) { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); commit(index); focusTrigger(); } }
</script>

<section class="specimen select-specimen" aria-label="Assign a review"><div class="specimen-heading"><span class="eyebrow">Make it a team effort</span><span class="subtle-chip">01 / Review</span></div><div class="review-art" aria-hidden="true"><span class="review-sheet"><i></i><i></i><i></i></span><span class="review-dot">✳</span></div><div class="section-heading"><div><h2>A second pair of eyes.</h2><p>Choose who takes the next design review.</p></div></div>
  <span class="field-label" id={id + '-label'}>Assign to</span><button bind:this={trigger} type="button" class="select-trigger" role="combobox" aria-haspopup="listbox" aria-labelledby={id + '-label ' + id + '-value'} aria-expanded={open} aria-controls={open ? id + '-list' : undefined} aria-activedescendant={open && choices[active] ? id + '-option-' + active : undefined} aria-describedby={id + '-help'} onclick={() => open ? close() : reveal()} onkeydown={keydown} onblur={blur}><span class={'avatar ' + person.color} aria-hidden="true">{person.initials}</span><span class="person-copy"><strong id={id + '-value'}>{person.name}</strong><small>{person.role}</small></span><span aria-hidden="true">⌄</span></button>
  {#if open}<div bind:this={popup} class="select-popup" popover="manual" style={position}><div class="popup-heading"><span>Choose a teammate</span><button type="button" class="icon-button" aria-label="Close choices" onclick={() => { close(); focusTrigger(); }}>×</button></div><ul id={id + '-list'} role="listbox" aria-labelledby={id + '-label'}>{#each choices as item, index (item.id)}<li id={id + '-option-' + index} role="option" aria-selected={selected === item.id} aria-disabled={item.disabled} data-active={index === active} tabindex="-1" onpointerdown={event => event.preventDefault()} onclick={() => { commit(index); focusTrigger(); }} onkeydown={event => optionKey(event, index)}><span class={'avatar ' + item.color} aria-hidden="true">{item.initials}</span><span class="person-copy"><strong>{item.name}</strong><small>{item.role}</small></span><span class="option-mark" aria-hidden="true">{selected === item.id ? '✓' : item.disabled ? '—' : ''}</span></li>{/each}</ul>{#if empty}<p class="empty-state">No teammates are available. Your current assignment is kept.</p>{/if}</div>{/if}
  <p class="quiet-note" id={id + '-help'}>↑ ↓ explore · Enter selects · Escape cancels</p><div class="assignment"><span class="assignment-dot"></span><p role="status"><strong>{person.name.split(' ')[0]}</strong> owns the next review.</p></div><label class="check-option"><input type="checkbox" bind:checked={empty} onchange={close} />Try an unavailable team</label>
</section>

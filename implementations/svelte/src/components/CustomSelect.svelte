<script lang="ts">
  import { onDestroy, tick } from 'svelte';
  import { people } from '../data';
  const id = $props.id();
  let trigger: HTMLButtonElement, popup = $state<HTMLDivElement>(), selected = $state(people[0].id), open = $state(false), empty = $state(false), active = $state(0), position = $state('');
  const choices = $derived(empty ? [] : people), enabled = $derived(choices.map((person, index) => person.disabled ? -1 : index).filter(index => index >= 0)), person = $derived(people.find(item => item.id === selected)!);
  let query = '', timer: ReturnType<typeof setTimeout> | undefined, disposed = false;
  function close() { open = false; clearTimeout(timer); query = ''; }
  function reveal() { if (open) return; active = choices.findIndex(item => item.id === selected && !item.disabled); open = true; }
  function commit(index: number) { const next = choices[index]; if (!next || next.disabled) return; selected = next.id; close(); }
  function focusTrigger() { trigger?.focus({ preventScroll: true }); }
  function reset() { close(); empty = false; selected = people[0].id; active = 0; focusTrigger(); }
  function explore(event: PointerEvent, index: number) { if (event.pointerType === 'mouse' && !choices[index]?.disabled) active = index; }
  $effect(() => {
    if (!open || !popup) return;
    const element = popup, controller = new AbortController(), signal = controller.signal;
    try { element.showPopover?.(); } catch { /* Fixed-position fallback. */ }
    function place() {
      if (!trigger) return;
      const viewport = window.visualViewport, width = viewport?.width ?? innerWidth, height = viewport?.height ?? innerHeight;
      const left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
      const anchor = trigger.getBoundingClientRect(), narrow = width <= 520 || matchMedia('(pointer:coarse)').matches;
      const popupWidth = Math.max(0, Math.min(narrow ? width - 24 : Math.max(anchor.width, 300), width - 24));
      const maxHeight = Math.max(0, height - 24);
      element.style.width = popupWidth + 'px'; element.style.maxHeight = maxHeight + 'px';
      const measured = Math.min(element.getBoundingClientRect().height || element.scrollHeight, maxHeight);
      const popupTop = narrow ? Math.max(top + 12, top + height - measured - 12)
        : anchor.bottom + measured + 8 <= top + height - 12 ? anchor.bottom + 8 : Math.max(top + 12, anchor.top - measured - 8);
      position = 'width:' + popupWidth + 'px;max-height:' + maxHeight + 'px;left:'
        + (narrow ? left + 12 : Math.max(left + 12, Math.min(anchor.left, left + width - popupWidth - 12)))
        + 'px;top:' + popupTop + 'px';
    }
    place(); addEventListener('resize', place, { signal }); addEventListener('scroll', place, { signal, capture: true }); window.visualViewport?.addEventListener('resize', place, { signal }); window.visualViewport?.addEventListener('scroll', place, { signal }); document.addEventListener('pointerdown', event => { if (!element.contains(event.target as Node) && !trigger?.contains(event.target as Node)) close(); }, { signal });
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

<section class="cs-widget" aria-label="Task assignment">
  <div class="cs-project">
    <span class="cs-project-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16v13H4zM8 3h8v4H8zM4 12h16" /></svg></span>
    <div><span class="cs-overline">IN THE STUDIO</span><h2>Website refresh</h2></div>
    <span class="cs-project-count">04 / 08</span>
  </div>
  <div class="cs-progress" aria-hidden="true"><span></span></div>
  <div class="cs-field">
    <span class="cs-label" id={id + '-label'}>Assign to</span>
    <button bind:this={trigger} type="button" class="cs-trigger" role="combobox" aria-haspopup="listbox"
      aria-labelledby={id + '-label ' + id + '-value'} aria-expanded={open}
      aria-controls={open ? id + '-list' : undefined}
      aria-activedescendant={open && choices[active] ? id + '-option-' + active : undefined}
      aria-describedby={id + '-help'} onclick={() => open ? close() : reveal()} onkeydown={keydown} onblur={blur}>
      <span class="cs-person" style:background={person.color} aria-hidden="true">{person.initials}</span>
      <span><strong id={id + '-value'}>{person.name}</strong><small>{person.role}</small></span>
      <svg class="cs-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 8 4 4 4-4" /></svg>
    </button>
    {#if open}
      <div bind:this={popup} class="cs-popup" popover="manual" style={position}>
        <div class="cs-popup-heading"><span>Choose an assignee</span><button type="button" tabindex="-1" aria-label="Close assignee choices" onclick={() => { close(); focusTrigger(); }}>×</button></div>
        <ul id={id + '-list'} role="listbox" aria-labelledby={id + '-label'}>
          {#each choices as item, index (item.id)}
            <li id={id + '-option-' + index} role="option" aria-selected={selected === item.id}
              aria-disabled={item.disabled} data-active={index === active} tabindex="-1"
              onpointerdown={event => event.preventDefault()} onpointermove={event => explore(event, index)}
              onclick={() => { commit(index); focusTrigger(); }} onkeydown={event => optionKey(event, index)}>
              <span class="cs-person" style:background={item.color} aria-hidden="true">{item.initials}</span>
              <span><strong>{item.name}</strong><small>{item.role}</small></span>
              <span class="cs-check" aria-hidden="true">{selected === item.id ? '✓' : ''}</span>
            </li>
          {/each}
        </ul>
        {#if empty}<p class="cs-empty-message">No one is available right now. Your current assignment is kept.</p>{/if}
        <div class="cs-popup-footer"><span>Type a name to jump to it</span><kbd>Esc</kbd></div>
      </div>
    {/if}
  </div>
  <p class="cs-help" id={id + '-help'}>One owner. A clear next step.</p>
  <div class="cs-assignment"><span class="cs-assignment-dot" aria-hidden="true"></span>
    <span role="status">{empty ? 'No available people. The existing assignment is preserved.' : person.name.split(' ')[0] + ' owns the next design review.'}</span>
  </div>
  <div class="cs-example-controls">
    <label><input type="checkbox" bind:checked={empty} onchange={close} />Preview an unavailable team</label>
    <button type="button" onclick={reset}>Reset</button>
  </div>
</section>

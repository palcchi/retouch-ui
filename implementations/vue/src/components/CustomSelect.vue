<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, useId, watch } from 'vue';
import { people } from '../data';
const id = useId(), trigger = ref<HTMLButtonElement>(), popup = ref<HTMLDivElement>();
const selected = ref(people[0].id), open = ref(false), empty = ref(false), active = ref(0), position = ref<Record<string, string>>({});
const choices = computed(() => empty.value ? [] : people), enabled = computed(() => choices.value.map((person, index) => person.disabled ? -1 : index).filter(index => index >= 0)), person = computed(() => people.find(item => item.id === selected.value)!);
let query = '', timer: ReturnType<typeof setTimeout> | undefined;
function close() { open.value = false; clearTimeout(timer); query = ''; }
function reveal() { if (open.value) return; active.value = choices.value.findIndex(item => item.id === selected.value && !item.disabled); open.value = true; }
function commit(index: number) { const next = choices.value[index]; if (!next || next.disabled) return; selected.value = next.id; close(); }
function focusTrigger() { trigger.value?.focus({ preventScroll: true }); }
function reset() { close(); empty.value = false; selected.value = people[0].id; active.value = 0; focusTrigger(); }
function explore(event: PointerEvent, index: number) { if (event.pointerType === 'mouse' && !choices.value[index]?.disabled) active.value = index; }
watch(open, async (value, _, onCleanup) => {
  if (!value) return;
  const controller = new AbortController(), signal = controller.signal; let element: HTMLDivElement | undefined;
  onCleanup(() => { controller.abort(); try { element?.hidePopover?.(); } catch { /* Already dismissed. */ } });
  await nextTick(); if (signal.aborted || !popup.value) return; element = popup.value;
  try { element.showPopover?.(); } catch { /* Fixed-position fallback. */ }
  function place() {
    if (!trigger.value || !element) return;
    const viewport = window.visualViewport, width = viewport?.width ?? innerWidth, height = viewport?.height ?? innerHeight;
    const left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
    const anchor = trigger.value.getBoundingClientRect(), narrow = width <= 520 || matchMedia('(pointer:coarse)').matches;
    const popupWidth = Math.max(0, Math.min(narrow ? width - 24 : Math.max(anchor.width, 300), width - 24));
    const maxHeight = Math.max(0, height - 24);
    element.style.width = popupWidth + 'px'; element.style.maxHeight = maxHeight + 'px';
    const measured = Math.min(element.getBoundingClientRect().height || element.scrollHeight, maxHeight);
    const popupTop = narrow ? Math.max(top + 12, top + height - measured - 12)
      : anchor.bottom + measured + 8 <= top + height - 12 ? anchor.bottom + 8 : Math.max(top + 12, anchor.top - measured - 8);
    position.value = {
      width: popupWidth + 'px', maxHeight: maxHeight + 'px',
      left: (narrow ? left + 12 : Math.max(left + 12, Math.min(anchor.left, left + width - popupWidth - 12))) + 'px',
      top: popupTop + 'px'
    };
  }
  place(); addEventListener('resize', place, { signal }); addEventListener('scroll', place, { signal, capture: true }); window.visualViewport?.addEventListener('resize', place, { signal }); window.visualViewport?.addEventListener('scroll', place, { signal }); document.addEventListener('pointerdown', event => { if (!element?.contains(event.target as Node) && !trigger.value?.contains(event.target as Node)) close(); }, { signal });
});
watch([active, open], async () => { await nextTick(); if (open.value) document.getElementById(id + '-option-' + active.value)?.scrollIntoView({ block: 'nearest' }); });
onUnmounted(() => clearTimeout(timer));
function keydown(event: KeyboardEvent) {
  if (event.key === 'Escape') { if (open.value) { event.preventDefault(); event.stopPropagation(); close(); } return; }
  if (event.key === 'Tab') { if (open.value) commit(active.value); close(); return; }
  if (['Enter', ' '].includes(event.key)) { event.preventDefault(); if (open.value) commit(active.value); else reveal(); return; }
  if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) { event.preventDefault(); const wasOpen = open.value; reveal(); if (!enabled.value.length) return; let index = enabled.value.indexOf(active.value); if (event.key === 'Home') index = 0; else if (event.key === 'End') index = enabled.value.length - 1; else if (wasOpen) index = Math.max(0, Math.min(enabled.value.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1))); active.value = enabled.value[Math.max(0, index)]; return; }
  if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) { event.preventDefault(); reveal(); clearTimeout(timer); query += event.key.toLowerCase(); timer = setTimeout(() => { query = ''; }, 650); const repeated = [...query].every(letter => letter === query[0]), needle = repeated ? query[0] : query, start = repeated ? enabled.value.indexOf(active.value) + 1 : 0; for (let step = 0; step < enabled.value.length; step++) { const index = enabled.value[(start + step) % enabled.value.length]; if (choices.value[index].name.toLowerCase().startsWith(needle)) { active.value = index; break; } } }
}
function blur(event: FocusEvent) { if (!popup.value?.contains(event.relatedTarget as Node)) close(); }
</script>

<template>
  <section class="cs-widget" aria-label="Task assignment">
    <div class="cs-project">
      <span class="cs-project-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16v13H4zM8 3h8v4H8zM4 12h16" /></svg></span>
      <div><span class="cs-overline">IN THE STUDIO</span><h2>Website refresh</h2></div>
      <span class="cs-project-count">04 / 08</span>
    </div>
    <div class="cs-progress" aria-hidden="true"><span /></div>
    <div class="cs-field">
      <span class="cs-label" :id="id + '-label'">Assign to</span>
      <button ref="trigger" type="button" class="cs-trigger" role="combobox" aria-haspopup="listbox"
        :aria-labelledby="id + '-label ' + id + '-value'" :aria-expanded="open"
        :aria-controls="open ? id + '-list' : undefined"
        :aria-activedescendant="open && choices[active] ? id + '-option-' + active : undefined"
        :aria-describedby="id + '-help'" @click="open ? close() : reveal()" @keydown="keydown" @blur="blur">
        <span class="cs-person" :style="{ background: person.color }" aria-hidden="true">{{ person.initials }}</span>
        <span><strong :id="id + '-value'">{{ person.name }}</strong><small>{{ person.role }}</small></span>
        <svg class="cs-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 8 4 4 4-4" /></svg>
      </button>
      <div v-if="open" ref="popup" class="cs-popup" popover="manual" :style="position">
        <div class="cs-popup-heading"><span>Choose an assignee</span><button type="button" tabindex="-1" aria-label="Close assignee choices" @click="close(); focusTrigger()">×</button></div>
        <ul :id="id + '-list'" role="listbox" :aria-labelledby="id + '-label'">
          <li v-for="(item, index) in choices" :key="item.id" :id="id + '-option-' + index" role="option"
            :aria-selected="selected === item.id" :aria-disabled="item.disabled" :data-active="index === active"
            @pointerdown.prevent @pointermove="explore($event, index)" @click="commit(index); focusTrigger()">
            <span class="cs-person" :style="{ background: item.color }" aria-hidden="true">{{ item.initials }}</span>
            <span><strong>{{ item.name }}</strong><small>{{ item.role }}</small></span>
            <span class="cs-check" aria-hidden="true">{{ selected === item.id ? '✓' : '' }}</span>
          </li>
        </ul>
        <p v-if="empty" class="cs-empty-message">No one is available right now. Your current assignment is kept.</p>
        <div class="cs-popup-footer"><span>Type a name to jump to it</span><kbd>Esc</kbd></div>
      </div>
    </div>
    <p class="cs-help" :id="id + '-help'">One owner. A clear next step.</p>
    <div class="cs-assignment"><span class="cs-assignment-dot" aria-hidden="true" />
      <span role="status">{{ empty ? 'No available people. The existing assignment is preserved.' : person.name.split(' ')[0] + ' owns the next design review.' }}</span>
    </div>
    <div class="cs-example-controls">
      <label><input type="checkbox" v-model="empty" @change="close" />Preview an unavailable team</label>
      <button type="button" @click="reset">Reset</button>
    </div>
  </section>
</template>

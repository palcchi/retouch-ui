<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, useId, watch } from 'vue';
import { people } from '../data';
const id = useId(), trigger = ref<HTMLButtonElement>(), popup = ref<HTMLDivElement>();
const selected = ref(people[0].id), open = ref(false), empty = ref(false), active = ref(0), position = ref<Record<string, string>>({});
const choices = computed(() => empty.value ? [] : people), enabled = computed(() => choices.value.map((person, index) => person.disabled ? -1 : index).filter(index => index >= 0)), person = computed(() => people.find(item => item.id === selected.value)!);
let query = '', timer: ReturnType<typeof setTimeout> | undefined;
function close() { open.value = false; clearTimeout(timer); query = ''; }
function reveal() { if (open.value) return; active.value = Math.max(0, choices.value.findIndex(item => item.id === selected.value)); open.value = true; }
function commit(index: number) { const next = choices.value[index]; if (!next || next.disabled) return; selected.value = next.id; close(); }
function focusTrigger() { trigger.value?.focus({ preventScroll: true }); }
watch(open, async (value, _, onCleanup) => {
  if (!value) return;
  const controller = new AbortController(), signal = controller.signal; let element: HTMLDivElement | undefined;
  onCleanup(() => { controller.abort(); try { element?.hidePopover?.(); } catch { /* Already dismissed. */ } });
  await nextTick(); if (signal.aborted || !popup.value) return; element = popup.value;
  try { element.showPopover?.(); } catch { /* Fixed-position fallback. */ }
  function place() { if (!trigger.value || !element) return; const viewport = visualViewport, width = viewport?.width ?? innerWidth, height = viewport?.height ?? innerHeight, left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0, anchor = trigger.value.getBoundingClientRect(), narrow = width < 600 || matchMedia('(pointer:coarse)').matches, popupWidth = Math.max(0, Math.min(narrow ? width - 24 : Math.max(anchor.width, 300), width - 24)), maxHeight = Math.max(0, height - 24), measured = Math.min(element.scrollHeight, maxHeight); position.value = { width: popupWidth + 'px', maxHeight: maxHeight + 'px', left: (narrow ? left + 12 : Math.max(left + 12, Math.min(anchor.left, left + width - popupWidth - 12))) + 'px', top: (narrow ? top + height - measured - 12 : Math.max(top + 12, Math.min(anchor.bottom + 8, top + height - measured - 12))) + 'px' }; }
  place(); addEventListener('resize', place, { signal }); addEventListener('scroll', place, { signal, capture: true }); visualViewport?.addEventListener('resize', place, { signal }); visualViewport?.addEventListener('scroll', place, { signal }); document.addEventListener('pointerdown', event => { if (!element?.contains(event.target as Node) && !trigger.value?.contains(event.target as Node)) close(); }, { signal });
});
watch(active, async () => { await nextTick(); if (open.value) document.getElementById(id + '-option-' + active.value)?.scrollIntoView({ block: 'nearest' }); });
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

<template><section class="specimen select-specimen" aria-label="Assign a review"><div class="specimen-heading"><span class="eyebrow">Make it a team effort</span><span class="subtle-chip">01 / Review</span></div><div class="review-art" aria-hidden="true"><span class="review-sheet"><i /><i /><i /></span><span class="review-dot">✳</span></div><div class="section-heading"><div><h2>A second pair of eyes.</h2><p>Choose who takes the next design review.</p></div></div>
  <span class="field-label" :id="id + '-label'">Assign to</span><button ref="trigger" type="button" class="select-trigger" role="combobox" aria-haspopup="listbox" :aria-labelledby="id + '-label ' + id + '-value'" :aria-expanded="open" :aria-controls="open ? id + '-list' : undefined" :aria-activedescendant="open && choices[active] ? id + '-option-' + active : undefined" :aria-describedby="id + '-help'" @click="open ? close() : reveal()" @keydown="keydown" @blur="blur"><span :class="['avatar', person.color]" aria-hidden="true">{{ person.initials }}</span><span class="person-copy"><strong :id="id + '-value'">{{ person.name }}</strong><small>{{ person.role }}</small></span><span aria-hidden="true">⌄</span></button>
  <div v-if="open" ref="popup" class="select-popup" popover="manual" :style="position"><div class="popup-heading"><span>Choose a teammate</span><button type="button" class="icon-button" aria-label="Close choices" @click="close(); focusTrigger()">×</button></div><ul :id="id + '-list'" role="listbox" :aria-labelledby="id + '-label'"><li v-for="(item, index) in choices" :key="item.id" :id="id + '-option-' + index" role="option" :aria-selected="selected === item.id" :aria-disabled="item.disabled" :data-active="index === active" @pointerdown.prevent @click="commit(index); focusTrigger()"><span :class="['avatar', item.color]" aria-hidden="true">{{ item.initials }}</span><span class="person-copy"><strong>{{ item.name }}</strong><small>{{ item.role }}</small></span><span class="option-mark" aria-hidden="true">{{ selected === item.id ? '✓' : item.disabled ? '—' : '' }}</span></li></ul><p v-if="empty" class="empty-state">No teammates are available. Your current assignment is kept.</p></div>
  <p class="quiet-note" :id="id + '-help'">↑ ↓ explore · Enter selects · Escape cancels</p><div class="assignment"><span class="assignment-dot" /><p role="status"><strong>{{ person.name.split(' ')[0] }}</strong> owns the next review.</p></div><label class="check-option"><input type="checkbox" v-model="empty" @change="close" />Try an unavailable team</label>
</section></template>

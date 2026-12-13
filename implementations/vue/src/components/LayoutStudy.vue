<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';
import { initialTasks } from '../data';
import { motionAllowed } from '../motion';
const layout = ref<'grid' | 'list'>('grid'), tasks = ref(initialTasks.map(task => ({ ...task }))), collection = ref<HTMLUListElement>();
const done = computed(() => tasks.value.filter(task => task.done).length);
let animations: Animation[] = [], version = 0, cleanup = () => {};
async function arrange(next: 'grid' | 'list') {
  if (next === layout.value || !collection.value) return;
  const token = ++version, nodes = [...collection.value.children] as HTMLElement[], before = nodes.map(node => node.getBoundingClientRect());
  animations.forEach(animation => animation.cancel()); layout.value = next; await nextTick(); if (token !== version || !motionAllowed()) return;
  animations = nodes.flatMap((node, index) => { if (!node.animate) return []; const after = node.getBoundingClientRect(); return [node.animate([{ transform: `translate(${before[index].left - after.left}px, ${before[index].top - after.top}px)` }, { transform: 'translate(0,0)' }], { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' })]; });
}
onMounted(() => { const media = matchMedia('(prefers-reduced-motion: reduce)'), stop = () => { if (media.matches) animations.forEach(animation => animation.cancel()); }; media.addEventListener('change', stop); cleanup = () => media.removeEventListener('change', stop); });
onUnmounted(() => { version++; animations.forEach(animation => animation.cancel()); cleanup(); });
</script>

<template><section class="specimen layout-specimen" aria-label="Task layout study"><div class="specimen-heading"><span class="eyebrow">The next small things</span><div class="segmented" aria-label="Task arrangement"><button type="button" :aria-pressed="layout === 'grid'" @click="arrange('grid')">▦ Grid</button><button type="button" :aria-pressed="layout === 'list'" @click="arrange('list')">☷ List</button></div></div>
  <div class="section-heading"><div><h2>A little progress.</h2><p>Four thoughtful details. One shared workspace.</p></div><output class="count-mark" :aria-label="done + ' of 4 tasks complete'">{{ done }}<span>/4</span></output></div>
  <ul ref="collection" class="task-collection" :data-layout="layout"><li v-for="task in tasks" :key="task.id" class="task-card" :data-done="task.done"><span :class="['task-art', task.color]" aria-hidden="true">{{ task.label === 'Type' ? 'Aa' : task.label === 'Care' ? '✳' : '↗' }}</span><div class="task-copy"><span class="eyebrow">{{ task.team }}</span><label><input type="checkbox" v-model="task.done" /><span>{{ task.title }}</span></label><span class="task-caption">{{ task.done ? 'A good detail, done.' : 'Ready for your attention.' }}</span></div></li></ul>
  <p class="quiet-note" role="status">{{ done }} of 4 complete. Your selections stay with you in either view.</p>
</section></template>

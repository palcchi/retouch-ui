<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { exampleIds, examples, type ExampleId, type ThemeChoice } from './data';
import ThemeSystem from './components/ThemeSystem.vue';
import { connectPreviewBridge } from './previewBridge';
import LayoutStudy from './components/LayoutStudy.vue';
import CustomSelect from './components/CustomSelect.vue';
import MorphStudy from './components/MorphStudy.vue';
const active = ref<ExampleId>('theme-system'), choice = ref<ThemeChoice>('system'), systemDark = ref(false);
const resolved = computed(() => choice.value === 'system' ? systemDark.value ? 'dark' : 'light' : choice.value), detail = computed(() => examples[active.value]);
let cleanup = () => {};
onMounted(() => {
  const media = matchMedia('(prefers-color-scheme: dark)'), update = () => { systemDark.value = media.matches; };
  const read = () => { const value = new URLSearchParams(location.search).get('example'); if (exampleIds.includes(value as ExampleId)) active.value = value as ExampleId; };
  try { const value = localStorage.getItem('retouch-starter-theme'); if (value === 'light' || value === 'dark' || value === 'system') choice.value = value; } catch { /* Optional persistence. */ }
  update(); read(); media.addEventListener('change', update); addEventListener('popstate', read);
  const disconnect = connectPreviewBridge(value => { choice.value = value; });
  cleanup = () => { media.removeEventListener('change', update); removeEventListener('popstate', read); disconnect(); };
});
onUnmounted(() => cleanup());
watch(resolved, value => { if (typeof document !== 'undefined') document.documentElement.dataset.theme = value; }, { immediate: true });
function choose(value: ThemeChoice) { choice.value = value; try { localStorage.setItem('retouch-starter-theme', value); } catch { /* In-memory choice remains available. */ } }
function navigate(id: ExampleId) { active.value = id; const url = new URL(location.href); url.searchParams.set('example', id); history.pushState(null, '', url); }
function label(id: ExampleId) { return id === 'theme-system' ? 'Appearance' : id === 'study-layout' ? 'Layout' : id === 'custom-select' ? 'Dropdown' : 'Morph'; }
</script>

<template>
  <div class="app-shell"><header class="site-header"><a class="wordmark" href="https://palcchi.github.io/retouch-ui/">retouch ui</a><span class="framework-label">Vue + TypeScript</span><button type="button" class="theme-toggle" :aria-label="'Switch to ' + (resolved === 'dark' ? 'light' : 'dark') + ' theme'" @click="choose(resolved === 'dark' ? 'light' : 'dark')">{{ resolved === 'dark' ? '☀' : '☾' }}</button></header>
    <nav class="example-nav" aria-label="Starter examples"><button v-for="id in exampleIds" :key="id" type="button" :aria-current="active === id ? 'page' : undefined" @click="navigate(id)">{{ label(id) }}</button></nav>
    <main><div class="page-heading"><span class="eyebrow">{{ detail.category }}</span><h1>{{ detail.title }}</h1><p>{{ detail.description }}</p></div><div class="demo-stage"><ThemeSystem v-if="active === 'theme-system'" :choice="choice" :resolved="resolved" @change="choose" /><LayoutStudy v-else-if="active === 'study-layout'" /><CustomSelect v-else-if="active === 'custom-select'" /><MorphStudy v-else /></div></main>
    <footer class="site-footer"><a href="https://palcchi.github.io/retouch-ui/">Built with Retouch UI</a><span>Four considered examples. Make them your own.</span></footer>
  </div>
</template>

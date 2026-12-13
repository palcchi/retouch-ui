<script setup lang="ts">
import { useId } from 'vue';
import type { ThemeChoice } from '../data';
defineProps<{ choice: ThemeChoice; resolved: string }>();
const emit = defineEmits<{ change: [choice: ThemeChoice] }>(), id = useId();
const choices: ThemeChoice[] = ['light', 'dark', 'system'];
</script>

<template><section class="specimen theme-specimen" aria-label="Appearance preferences">
  <div class="specimen-heading"><span class="eyebrow">Your workspace</span><span class="status-chip"><i />All settled</span></div>
  <div class="theme-art" aria-hidden="true"><div class="art-orbit" /><div class="art-sun" /><div class="art-window"><span /><span /><span /></div><span class="art-caption">A little room to focus.</span></div>
  <div class="section-heading"><div><h2>Feels like you.</h2><p>A comfortable canvas for your next idea.</p></div><span class="small-mark" aria-hidden="true">Aa</span></div>
  <fieldset class="theme-options"><legend>Appearance</legend><label v-for="value in choices" :key="value" class="theme-option" :data-selected="choice === value"><input type="radio" :name="id" :value="value" :checked="choice === value" @change="emit('change', value)" /><span :class="['theme-swatch', 'swatch-' + value]" aria-hidden="true"><i /><i /><i /></span><span>{{ value[0].toUpperCase() + value.slice(1) }}</span><span class="radio-mark" aria-hidden="true" /></label></fieldset>
  <p class="quiet-note" role="status">{{ choice === 'system' ? 'Following your device. Currently ' + resolved + '.' : 'Your ' + choice + ' preference is saved on this device when storage is available.' }}</p>
</section></template>

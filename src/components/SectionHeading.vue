<script setup>
import HighlightText from './HighlightText.vue'

// Section title with gradient words, an optional red label above and a subtitle below
defineProps({
  title: { type: String, required: true },
  highlight: String,
  eyebrow: String,
  subtitle: String,
  // 'center' or 'left'
  align: { type: String, default: 'center' },
  // light text, for use over a photo under a dark fade
  light: { type: Boolean, default: false },
})
</script>

<template>
  <div :class="{ 'text-center': align === 'center' }">
    <p v-if="eyebrow" class="eyebrow mb-3" :class="{ 'text-[#ff9b8f]!': light }">{{ eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight md:text-4xl" :class="{ 'text-white': light }">
      <HighlightText :text="title" :highlight="highlight" />
    </h2>
    <p
      v-if="subtitle"
      class="mt-4 max-w-2xl text-lg"
      :class="[light ? 'text-white/80' : 'text-slate-600', { 'mx-auto': align === 'center' }]"
    >
      {{ subtitle }}
    </p>
  </div>
</template>

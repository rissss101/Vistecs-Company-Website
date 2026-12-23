<script setup>
import HighlightText from './HighlightText.vue'

// A smaller version of the hero heading: gradient words + soft white subtitle
defineProps({
  title: { type: String, required: true },
  highlight: String,
  subtitle: String,
  // 'center' or 'left'
  align: { type: String, default: 'center' },
})
</script>

<template>
  <div :class="{ 'text-center': align === 'center' }">
    <h2 class="text-3xl font-bold tracking-tight md:text-4xl">
      <HighlightText :text="title" :highlight="highlight" />
    </h2>
    <p
      v-if="subtitle"
      class="mt-4 max-w-2xl text-lg text-white/70"
      :class="{ 'mx-auto': align === 'center' }"
    >
      {{ subtitle }}
    </p>
  </div>
</template>

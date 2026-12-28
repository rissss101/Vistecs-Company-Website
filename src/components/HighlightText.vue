<script setup>
import { computed } from 'vue'

// Prints text with one phrase styled differently (the brand gradient by default)
const props = defineProps({
  text: { type: String, required: true },
  highlight: String,
  markClass: { type: String, default: 'text-gradient' },
})

const parts = computed(() => {
  const start = props.highlight ? props.text.indexOf(props.highlight) : -1
  if (start === -1) return { before: props.text, mark: '', after: '' }
  return {
    before: props.text.slice(0, start),
    mark: props.highlight,
    after: props.text.slice(start + props.highlight.length),
  }
})
</script>

<template>
  {{ parts.before }}<span v-if="parts.mark" :class="markClass">{{ parts.mark }}</span
  >{{ parts.after }}
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

// Wrap a whole section in <RevealSection>. Its content is NOT rendered until
// the visitor scrolls near it. Then it is created and slides/fades in.
//
//   <RevealSection class="px-6 py-20" direction="up">
//     ...anything...
//   </RevealSection>

const props = defineProps({
  // The HTML tag to use: 'section', 'div', 'footer'...
  tag: { type: String, default: 'section' },
  // up | down | left | right | zoom (same animations as v-reveal)
  direction: {
    type: String,
    default: 'up',
    validator: (value) => ['up', 'down', 'left', 'right', 'zoom'].includes(value),
  },
  // Delay in milliseconds before the animation starts
  delay: { type: Number, default: 0 },
  // Space reserved while the content doesn't exist yet,
  // so the page doesn't jump around too much when it appears
  minHeight: { type: String, default: '20rem' },
})

const root = ref(null)
const visible = ref(false)
let observer = null

const style = computed(() => ({
  '--reveal-delay': `${props.delay}ms`,
  ...(visible.value ? {} : { minHeight: props.minHeight }),
}))

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true // this creates the content
        observer.disconnect() // only once
      }
    },
    { rootMargin: '0px 0px -80px 0px' }
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
})
</script>

<template>
  <component
    :is="tag"
    ref="root"
    :data-reveal="direction"
    :data-revealed="visible ? '' : null"
    :style="style"
  >
    <!-- v-if: nothing inside is created until visible is true -->
    <slot v-if="visible" />
  </component>
</template>
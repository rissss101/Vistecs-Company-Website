<script setup>
import { ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'

// A photo that falls back to a branded placeholder when the file isn't there yet.
// Put the photos in /public/images/ with the names used in src/data/.
// The parent sets the size, e.g. class="aspect-4/3 rounded-2xl".
const props = defineProps({
  src: String,
  alt: { type: String, default: '' },
  // AppIcon name shown on the placeholder
  icon: { type: String, default: 'globe' },
  // Which part of the photo stays in view when it is cropped, e.g. 'center top'
  position: String,
  // a dark placeholder, for photos that have white text over them
  dark: { type: Boolean, default: false },
})

const failed = ref(!props.src)
watch(
  () => props.src,
  (src) => (failed.value = !src),
)

// In development, the placeholder says which file it is waiting for
const isDev = import.meta.env.DEV
</script>

<template>
  <div class="relative overflow-hidden bg-slate-100">
    <img
      v-if="!failed"
      :src="src"
      :alt="alt"
      loading="lazy"
      decoding="async"
      class="absolute inset-0 h-full w-full object-cover"
      :style="position ? { objectPosition: position } : undefined"
      @error="failed = true"
    />
    <div
      v-else
      class="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-br"
      :class="
        dark ? 'from-[#2a2320] via-[#16181d] to-[#0b0d11]' : 'from-[#fff1e8] via-white to-[#fde3e5]'
      "
      :role="alt ? 'img' : undefined"
      :aria-label="alt || undefined"
    >
      <AppIcon
        :name="icon"
        class="text-5xl"
        :class="dark ? 'text-white/15' : 'text-brand-red/35'"
      />
      <span
        v-if="isDev && src"
        class="rounded bg-white/80 px-2 py-0.5 font-mono text-xs text-slate-500"
      >
        {{ src }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  role: String,
  bio: String,
})

// "Aisha Rahman" -> "AR". Swap for a real photo later.
const initials = computed(() =>
  props.name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join(''),
)
</script>

<template>
  <div class="surface surface-hover h-full p-6 text-center">
    <!-- initials inside a red-to-orange ring -->
    <div
      class="mx-auto mb-4 h-20 w-20 rounded-full bg-linear-to-br from-brand-red to-brand-orange p-0.5 shadow-lg shadow-brand-red/20"
      aria-hidden="true"
    >
      <div
        class="flex h-full w-full items-center justify-center rounded-full bg-white font-display text-xl font-bold text-ink"
      >
        {{ initials }}
      </div>
    </div>
    <h3 class="font-bold">{{ name }}</h3>
    <p class="text-sm font-medium text-brand-red">{{ role }}</p>
    <p class="mt-3 text-sm text-slate-600">{{ bio }}</p>
  </div>
</template>

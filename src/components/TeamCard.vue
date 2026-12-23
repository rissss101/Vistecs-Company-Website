<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  role: String,
  bio: String,
})

// "Aisha Rahman" -> "AR". Swap for a real photo later (see the note in the guide).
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
    <!-- initials inside a glowing red-to-orange ring -->
    <div
      class="mx-auto mb-4 h-20 w-20 rounded-full bg-linear-to-br from-brand-red to-brand-orange p-0.5 shadow-lg shadow-brand-red/40"
      aria-hidden="true"
    >
      <div
        class="flex h-full w-full items-center justify-center rounded-full bg-ink font-display text-xl font-bold"
      >
        {{ initials }}
      </div>
    </div>
    <h3 class="font-bold">{{ name }}</h3>
    <p class="text-sm font-medium text-brand-orange">{{ role }}</p>
    <p class="mt-3 text-sm text-white/60">{{ bio }}</p>
  </div>
</template>

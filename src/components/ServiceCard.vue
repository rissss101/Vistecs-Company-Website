<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  icon: String,
  title: String,
  description: String,
  // Optional: the card only shows the list when features are provided
  features: { type: Array, default: () => [] },
  // Optional longer text (paragraphs), tucked behind "Read more"
  details: { type: Array, default: () => [] },
})
</script>

<template>
  <div class="surface surface-hover group flex h-full flex-col p-6">
    <!-- the icon glows like the core of the hero animation on hover -->
    <div
      v-if="icon"
      class="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-brand-red/40 bg-brand-red/10 text-2xl text-brand-orange transition group-hover:shadow-[0_0_24px_rgb(225_29_46/0.55)]"
    >
      <AppIcon :name="icon" />
    </div>
    <h3 class="mb-2 text-lg font-bold">{{ title }}</h3>
    <p class="text-white/70">{{ description }}</p>

    <ul
      v-if="features.length"
      class="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-white/70"
    >
      <li v-for="feature in features" :key="feature" class="flex items-start gap-2">
        <AppIcon name="check" class="mt-0.5 shrink-0 text-brand-orange" />
        {{ feature }}
      </li>
    </ul>

    <details v-if="details.length" class="group/more mt-auto pt-4 text-sm">
      <summary
        class="cursor-pointer list-none font-semibold text-brand-orange hover:underline [&::-webkit-details-marker]:hidden"
      >
        <span class="group-open/more:hidden">Read more +</span>
        <span class="hidden group-open/more:inline">Show less −</span>
      </summary>
      <p v-for="paragraph in details" :key="paragraph" class="mt-3 text-white/70">
        {{ paragraph }}
      </p>
    </details>
  </div>
</template>

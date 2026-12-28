<script setup>
import AppIcon from './AppIcon.vue'
import SmartImage from './SmartImage.vue'

defineProps({
  icon: String,
  title: String,
  description: String,
  // Optional photo across the top of the card (see SmartImage)
  image: String,
  imagePosition: String,
  // Photo fills the whole card, with white text over a dark fade (as on the Home page)
  overlay: { type: Boolean, default: false },
  // With overlay: a colour taken from the photo, hinted in the icon
  accent: String,
})
</script>

<template>
  <!-- Photo behind the whole card -->
  <div
    v-if="overlay"
    class="photo-card group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-xl shadow-lg"
    :style="accent ? { '--accent': accent } : undefined"
  >
    <SmartImage
      :src="image"
      :alt="title"
      :icon="icon"
      :position="imagePosition"
      dark
      class="photo absolute! inset-0 -z-20"
    />
    <div class="fade absolute inset-0 -z-10" aria-hidden="true"></div>

    <div class="p-6">
      <span v-if="icon" class="glass-icon mb-4"><AppIcon :name="icon" /></span>
      <h3 class="mb-2 text-lg font-bold text-white">{{ title }}</h3>
      <p class="text-white/80">{{ description }}</p>
      <!-- optional extra line, e.g. "Open PDF" on the About page document cards -->
      <slot />
    </div>
  </div>

  <!-- Photo across the top, text on white below -->
  <div v-else class="surface surface-hover group flex h-full flex-col overflow-hidden">
    <SmartImage
      v-if="image"
      :src="image"
      :alt="title"
      :icon="icon"
      :position="imagePosition"
      class="aspect-video"
    />

    <div class="flex flex-1 flex-col p-6" :class="{ 'pt-0': image }">
      <!-- the icon sits on the edge of the photo -->
      <div
        v-if="icon"
        class="icon-badge mb-4 h-12 w-12 text-2xl transition group-hover:bg-brand-red group-hover:text-white"
        :class="image ? 'relative -mt-6 bg-white shadow-md ring-1 ring-slate-200' : ''"
      >
        <AppIcon :name="icon" />
      </div>
      <h3 class="mb-2 text-lg font-bold">{{ title }}</h3>
      <p class="text-slate-600">{{ description }}</p>
    </div>
  </div>
</template>

<style scoped>
/* same height as the card with the photo across the top */
.photo-card {
  min-height: 23.5rem;
}
/* near-black from the bottom, where the text is, clearing towards the top */
.fade {
  background: linear-gradient(
    to top,
    rgb(8 10 14 / 0.92),
    rgb(8 10 14 / 0.72) 35%,
    rgb(8 10 14 / 0.25) 65%,
    rgb(8 10 14 / 0.05)
  );
}
/* a slow, gentle zoom on hover */
.photo {
  transition: scale 0.7s ease;
}
.photo-card:hover .photo {
  scale: 1.05;
}
@media (prefers-reduced-motion: reduce) {
  .photo-card:hover .photo {
    scale: none;
  }
}
</style>

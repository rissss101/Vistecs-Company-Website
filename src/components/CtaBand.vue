<script setup>
import { RouterLink } from 'vue-router'
import HighlightText from './HighlightText.vue'
import RevealSection from './RevealSection.vue'
import SmartImage from './SmartImage.vue'

// The closing call-to-action shared by the content pages:
// a slim band over a photo of the Kuala Lumpur skyline from Titiwangsa lake
defineProps({
  title: { type: String, required: true },
  highlight: String,
  subtitle: String,
  ctaLabel: { type: String, required: true },
  ctaTo: { type: String, default: '/contact' },
})
</script>

<template>
  <section
    class="cta-band relative isolate overflow-hidden px-6 py-14 text-center text-white md:py-16"
  >
    <SmartImage
      src="/images/footer.jpg"
      icon="building"
      position="center 18%"
      class="cta-photo absolute! inset-0 -z-20"
    />
    <div class="cta-fade absolute inset-0 -z-10" aria-hidden="true"></div>

    <RevealSection direction="zoom" tag="div" min-height="10rem">
      <h2 class="text-3xl font-bold tracking-tight md:text-4xl">
        <HighlightText :text="title" :highlight="highlight" />
      </h2>
      <p v-if="subtitle" class="mx-auto mt-4 max-w-2xl text-lg text-white/85">{{ subtitle }}</p>
      <RouterLink :to="ctaTo" class="btn-light mt-8">{{ ctaLabel }}</RouterLink>
    </RevealSection>
  </section>
</template>

<style scoped>
/* the photo is toned down a little, then laid under a soft dark fade that is deepest behind the
   text in the middle, so the white heading and button stay clear */
.cta-photo :deep(img) {
  filter: brightness(0.9) saturate(1.1);
}
.cta-fade {
  background:
    radial-gradient(ellipse 55% 85% at 50% 50%, rgb(8 10 14 / 0.42), transparent),
    rgb(8 10 14 / 0.32);
}
/* the brand red is too dark on the photo, so the highlighted words use lighter shades of the
   red-to-orange gradient */
.cta-band :deep(.text-gradient) {
  background-image: linear-gradient(to right, #ff6f61, #ffa94d);
}
</style>

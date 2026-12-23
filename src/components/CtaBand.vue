<script setup>
import { RouterLink } from 'vue-router'
import AmbientBackground from './AmbientBackground.vue'
import RevealSection from './RevealSection.vue'
import SectionHeading from './SectionHeading.vue'

// The closing call-to-action shared by the content pages
defineProps({
  title: { type: String, required: true },
  highlight: String,
  subtitle: String,
  ctaLabel: { type: String, required: true },
  ctaTo: { type: String, default: '/contact' },
})
</script>

<template>
  <RevealSection
    class="relative isolate px-6 py-24 text-center"
    direction="zoom"
    min-height="18rem"
  >
    <AmbientBackground variant="center" />
    <SectionHeading :title="title" :highlight="highlight" :subtitle="subtitle" />
    <RouterLink :to="ctaTo" class="btn-primary mt-8">{{ ctaLabel }}</RouterLink>
  </RevealSection>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import AmbientBackground from '../components/AmbientBackground.vue'
import CtaBand from '../components/CtaBand.vue'
import HeroSection from '../components/HeroSection.vue'
import RevealSection from '../components/RevealSection.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { sectors, stats } from '../data/company'
import { services } from '../data/services'
</script>

<template>
  <HeroSection
    title="Reliable IT Solutions for Growing Businesses"
    subtitle="High-quality IT support and one-stop solutions. From now on, your IT concerns are Vistecs business."
    cta-label="Request a Consultation"
    cta-to="/contact"
    secondary-label="See our services"
    secondary-to="/services"
  >
    <!-- This content goes into the hero's <slot /> -->
    <dl class="mx-auto grid max-w-2xl grid-cols-3 gap-6">
      <div v-for="stat in stats" :key="stat.label">
        <dd class="text-3xl font-bold">{{ stat.value }}</dd>
        <dt class="text-sm text-white/70">{{ stat.label }}</dt>
      </div>
    </dl>
  </HeroSection>

  <!-- Core support services; the Services page has the full detail -->
  <RevealSection class="relative isolate px-6 py-20" direction="up" min-height="32rem">
    <AmbientBackground variant="right" />
    <div class="mx-auto max-w-6xl">
      <SectionHeading class="mb-12" title="What we do" highlight="we do" />
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="(service, index) in services" :key="service.id" v-reveal.up="index * 120">
          <ServiceCard :icon="service.icon" :title="service.title" :description="service.summary" />
        </div>
      </div>

      <div class="mt-10 text-center">
        <RouterLink to="/services" class="btn-secondary">View all services</RouterLink>
      </div>
    </div>
  </RevealSection>

  <!-- Who we support -->
  <section class="border-y border-white/5 bg-white/[0.02] px-6 py-16 text-center">
    <SectionHeading
      v-reveal.up
      title="Who we support"
      highlight="we support"
      subtitle="Professional information and technology support services for all industries."
    />
    <ul class="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3">
      <li
        v-for="(sector, index) in sectors"
        :key="sector"
        v-reveal.up="index * 100"
        class="rounded-full border border-brand-red/40 bg-brand-red/10 px-6 py-2 font-semibold"
      >
        {{ sector }}
      </li>
    </ul>
  </section>

  <!-- Call to action -->
  <CtaBand
    title="Ready to talk about your IT needs?"
    highlight="your IT needs?"
    subtitle="Drop us an email, pick up the phone or visit our office in Subang Jaya."
    cta-label="Contact us"
  />
</template>

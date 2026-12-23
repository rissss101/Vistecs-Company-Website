<script setup>
import AmbientBackground from '../components/AmbientBackground.vue'
import AppIcon from '../components/AppIcon.vue'
import CtaBand from '../components/CtaBand.vue'
import HeroSection from '../components/HeroSection.vue'
import RevealSection from '../components/RevealSection.vue'
import SectionHeading from '../components/SectionHeading.vue'
import TeamCard from '../components/TeamCard.vue'
import { about, approach, company, contact, milestones, team, values } from '../data/company'

const facts = [
  { label: 'Registered name', value: company.name },
  { label: 'Registration no.', value: company.registrationNo },
  { label: 'Incorporated', value: company.incorporated },
  { label: 'Paid-up capital', value: company.paidUpCapital },
  { label: 'Headquarters', value: contact.address },
]
</script>

<template>
  <!-- Page header -->
  <HeroSection
    compact
    title="About us"
    highlight="us"
    subtitle="Technology and consulting: professional IT support services for all industries."
  />

  <!-- About Vistecs + corporate information -->
  <section class="relative isolate px-6 py-20">
    <AmbientBackground variant="right" />
    <div class="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
      <div v-reveal.left>
        <SectionHeading class="mb-4" align="left" title="About Vistecs" highlight="Vistecs" />
        <p v-for="paragraph in about" :key="paragraph" class="mb-4 text-white/70">
          {{ paragraph }}
        </p>
      </div>

      <div v-reveal.right class="surface p-6 md:p-8">
        <h2 class="mb-2 text-xl font-bold">Corporate information</h2>
        <dl class="divide-y divide-white/10">
          <div
            v-for="fact in facts"
            :key="fact.label"
            class="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6"
          >
            <dt class="shrink-0 text-sm text-white/60">{{ fact.label }}</dt>
            <dd class="font-semibold sm:text-right">{{ fact.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>

  <!-- How we support clients -->
  <section class="border-y border-white/5 bg-white/[0.02] px-6 py-20">
    <div class="mx-auto max-w-3xl">
      <SectionHeading v-reveal.up class="mb-8" title="How we support you" highlight="support you" />
      <div v-reveal.up="150" class="space-y-4 text-white/70">
        <p v-for="paragraph in approach" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
  </section>

  <!-- Values -->
  <section class="relative isolate px-6 py-20">
    <AmbientBackground variant="left" />
    <div class="mx-auto max-w-6xl">
      <SectionHeading v-reveal.up class="mb-10" title="What we stand for" highlight="stand for" />
      <div class="grid gap-6 md:grid-cols-3">
        <div v-for="(value, index) in values" :key="value.title" v-reveal.up="index * 120">
          <div class="surface surface-hover h-full p-6">
            <div
              class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-brand-red/40 bg-brand-red/10 text-2xl text-brand-orange"
            >
              <AppIcon :name="value.icon" />
            </div>
            <h3 class="mb-2 font-bold">{{ value.title }}</h3>
            <p class="text-white/70">{{ value.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Timeline: appears once data/company.js has milestones -->
  <section v-if="milestones.length" class="relative isolate px-6 py-20">
    <AmbientBackground variant="right" />
    <div class="mx-auto max-w-3xl">
      <SectionHeading v-reveal.up class="mb-10" title="Our journey" highlight="journey" />
      <ol
        class="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-linear-to-b before:from-brand-orange before:via-brand-red before:to-transparent"
      >
        <li
          v-for="(milestone, index) in milestones"
          :key="milestone.year"
          v-reveal.up="index * 100"
          class="relative pl-10"
        >
          <span
            class="absolute top-1 left-0 h-[15px] w-[15px] rounded-full bg-brand-red shadow-[0_0_16px_4px_rgb(225_29_46/0.55)]"
            aria-hidden="true"
          ></span>
          <p class="font-display font-bold text-brand-orange">{{ milestone.year }}</p>
          <p class="text-white/70">{{ milestone.text }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- Team: appears once data/company.js has team members -->
  <RevealSection
    v-if="team.length"
    class="border-y border-white/5 bg-white/[0.02] px-6 py-20"
    direction="left"
  >
    <div class="mx-auto max-w-6xl">
      <SectionHeading class="mb-10" title="Meet the team" highlight="the team" />
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <TeamCard
          v-for="member in team"
          :key="member.id"
          :name="member.name"
          :role="member.role"
          :bio="member.bio"
        />
      </div>
    </div>
  </RevealSection>

  <!-- Call to action -->
  <CtaBand title="Want to work with us?" highlight="with us?" cta-label="Get in touch" />
</template>

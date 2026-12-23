<script setup>
import { ref, computed } from 'vue'
import AmbientBackground from '../components/AmbientBackground.vue'
import CtaBand from '../components/CtaBand.vue'
import HeroSection from '../components/HeroSection.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ServiceCard from '../components/ServiceCard.vue'
import {
  categories,
  faqs,
  processSteps,
  services,
  solutions,
  solutionsIntro,
  supportIntro,
} from '../data/services'

// State
const activeCategory = ref('All')
const openFaq = ref(null) // index of the open question, or null

// Computed: re-runs automatically whenever activeCategory changes
const filteredSolutions = computed(() =>
  activeCategory.value === 'All'
    ? solutions
    : solutions.filter((solution) => solution.category === activeCategory.value),
)

function toggleFaq(index) {
  openFaq.value = openFaq.value === index ? null : index
}
</script>

<template>
  <!-- Page header -->
  <HeroSection
    compact
    title="Our Services"
    highlight="Services"
    subtitle="Cost-effective solutions from experts in different fields, fitted to your situation."
  />

  <!-- Core support services -->
  <section class="relative isolate px-6 py-16">
    <AmbientBackground variant="right" />
    <div class="mx-auto max-w-6xl">
      <SectionHeading
        v-reveal.up
        class="mb-10"
        title="IT support services"
        highlight="support services"
        :subtitle="supportIntro"
      />
      <div class="grid gap-6 md:grid-cols-2">
        <div v-for="(service, index) in services" :key="service.id" v-reveal.up="(index % 2) * 120">
          <ServiceCard
            :icon="service.icon"
            :title="service.title"
            :description="service.description"
            :features="service.features"
            :details="service.details"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- Technology solutions: filter + grid -->
  <section class="border-y border-white/5 bg-white/[0.02] px-6 py-16">
    <div class="mx-auto max-w-6xl">
      <SectionHeading
        v-reveal.up
        class="mb-8"
        title="IT Solutions"
        highlight="Solutions"
        :subtitle="solutionsIntro"
      />
      <div
        class="mb-10 flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Filter solutions"
      >
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          :aria-pressed="activeCategory === category"
          class="rounded-full border px-5 py-2 text-sm font-medium transition"
          :class="
            activeCategory === category
              ? 'border-brand-red bg-brand-red text-white shadow-lg shadow-brand-red/30'
              : 'border-white/20 text-white/70 hover:border-white hover:bg-white/10 hover:text-white'
          "
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <Transition name="fade" mode="out-in">
        <div :key="activeCategory" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="(solution, index) in filteredSolutions"
            :key="solution.id"
            v-reveal.left="(index % 3) * 120"
          >
            <ServiceCard
              :icon="solution.icon"
              :title="solution.title"
              :description="solution.description"
              :features="solution.features"
              :details="solution.details"
            />
          </div>
        </div>
      </Transition>
    </div>
  </section>

  <!-- How we work -->
  <section class="px-6 py-16">
    <div class="mx-auto max-w-6xl">
      <SectionHeading v-reveal.up class="mb-10" title="How we work" highlight="we work" />
      <ol class="grid gap-8 md:grid-cols-4">
        <li
          v-for="(step, index) in processSteps"
          :key="step.title"
          v-reveal.up="index * 150"
          class="relative"
        >
          <!-- beam joining this step to the next one -->
          <span
            v-if="index < processSteps.length - 1"
            class="absolute top-5 -right-6 left-14 hidden h-px bg-linear-to-r from-brand-red to-transparent md:block"
            aria-hidden="true"
          ></span>
          <span
            class="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand-red font-display font-bold shadow-[0_0_20px_rgb(225_29_46/0.6)]"
          >
            {{ index + 1 }}
          </span>
          <h3 class="mb-1 font-bold">{{ step.title }}</h3>
          <p class="text-sm text-white/60">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- FAQ accordion -->
  <section class="relative isolate border-t border-white/5 px-6 py-16">
    <AmbientBackground variant="left" />
    <div class="mx-auto max-w-3xl">
      <SectionHeading v-reveal.up class="mb-8" title="Common questions" highlight="questions" />
      <div class="surface divide-y divide-white/10 overflow-hidden">
        <div v-for="(faq, index) in faqs" :key="faq.question">
          <h3 class="font-sans">
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-medium transition hover:bg-white/5 focus-visible:-outline-offset-2"
              :aria-expanded="openFaq === index"
              :aria-controls="`faq-${index}`"
              @click="toggleFaq(index)"
            >
              {{ faq.question }}
              <span class="text-xl text-brand-orange" aria-hidden="true">
                {{ openFaq === index ? '−' : '+' }}
              </span>
            </button>
          </h3>
          <Transition name="fade">
            <p v-show="openFaq === index" :id="`faq-${index}`" class="px-6 pb-5 text-white/70">
              {{ faq.answer }}
            </p>
          </Transition>
        </div>
      </div>
    </div>
  </section>

  <!-- Call to action -->
  <CtaBand
    title="Not sure which service you need?"
    highlight="you need?"
    subtitle="Our experts in different fields will take care of each of your needs."
    cta-label="Talk to our team"
  />
</template>

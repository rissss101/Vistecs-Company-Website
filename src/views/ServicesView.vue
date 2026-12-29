<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import CtaBand from '../components/CtaBand.vue'
import HeroSection from '../components/HeroSection.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ServiceCard from '../components/ServiceCard.vue'
import SmartImage from '../components/SmartImage.vue'
import {
  faqs,
  processSteps,
  services,
  solutionCategories,
  solutionsIntro,
  supportIntro,
} from '../data/services'

const openFaq = ref(null) // index of the open question, or null

function toggleFaq(index) {
  openFaq.value = openFaq.value === index ? null : index
}
</script>

<template>
  <!-- Page header -->
  <HeroSection
    compact
    long
    title="Cost-effective solutions from experts in different fields, fitted to your situation."
    highlight="fitted to your situation"
    subtitle="From support and networks to cloud and security, our experts tailor each solution to your needs and budget."
  />

  <!-- IT support services: tall photo cards, as in "What we do" on the Home page -->
  <section class="relative isolate px-6 py-20">
    <div class="mx-auto max-w-368">
      <SectionHeading
        v-reveal.up
        class="mb-12"
        eyebrow="Support"
        title="IT support services"
        highlight="support services"
        :subtitle="supportIntro"
      />
      <div class="service-row">
        <div
          v-for="(service, index) in services"
          :key="service.id"
          v-reveal.up="index * 120"
          class="service-slot"
        >
          <ServiceCard
            overlay
            :icon="service.icon"
            :image="service.image"
            :image-position="service.imagePosition"
            :accent="service.accent"
            :title="service.title"
            :description="service.description"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- IT solutions in four categories -->
  <section class="border-y border-slate-200 py-20">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading
        v-reveal.up
        eyebrow="Solutions"
        title="IT Solutions"
        highlight="Solutions"
        :subtitle="solutionsIntro"
      />

      <!-- Jump to a category -->
      <nav
        v-reveal.up="100"
        aria-label="Solution categories"
        class="mt-8 mb-16 flex flex-wrap justify-center gap-2"
      >
        <RouterLink
          v-for="category in solutionCategories"
          :key="category.id"
          :to="{ hash: `#${category.id}` }"
          class="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-red hover:text-brand-red"
        >
          <AppIcon :name="category.icon" class="text-brand-red" />
          {{ category.title }}
        </RouterLink>
      </nav>
    </div>

    <!-- Each solution: its photo fills the full page width behind the caption. The caption
         keeps to one side (alternating), with a dark fade behind it so the white text stays
         clear, while the other side shows the photo. The item boxes are tinted with a colour
         taken from the photo (--accent). -->
    <div class="space-y-24">
      <article
        v-for="(category, index) in solutionCategories"
        :id="category.id"
        :key="category.id"
        class="solution relative isolate overflow-hidden"
        :class="index % 2 ? 'caption-left' : 'caption-right'"
        :style="{ '--accent': category.accent }"
      >
        <SmartImage
          :src="category.image"
          :icon="category.icon"
          :position="category.imagePosition"
          class="absolute! inset-0 -z-20"
        />
        <div class="scrim absolute inset-0 -z-10" aria-hidden="true"></div>

        <div
          class="solution-body mx-auto grid max-w-300 items-center px-6 lg:grid-cols-2 lg:gap-14"
        >
          <div v-reveal.up="150" class="caption">
            <h3 class="text-3xl font-bold tracking-tight text-white">{{ category.title }}</h3>
            <p class="mt-4 text-white/85">{{ category.intro }}</p>
            <ul class="mt-6 space-y-4">
              <li
                v-for="item in category.items"
                :key="item.title"
                class="glass-item flex gap-4 p-4"
              >
                <span class="glass-icon"><AppIcon :name="item.icon" /></span>
                <div>
                  <h4 class="font-bold text-white">{{ item.title }}</h4>
                  <p class="mt-1 text-sm text-white/80">{{ item.text }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </article>
    </div>
  </section>

  <!-- How we work: a dark panel with a glowing path through four steps -->
  <section class="px-6 pb-20">
    <div class="work relative isolate mx-auto max-w-368 overflow-hidden">
      <div class="work-glow absolute inset-0 -z-10" aria-hidden="true"></div>
      <SectionHeading
        v-reveal.up
        light
        class="mb-14"
        eyebrow="Our process"
        title="How we work"
        highlight="we work"
        subtitle="Four steps from the first conversation to day-to-day care."
      />
      <ol class="steps">
        <li
          v-for="(step, index) in processSteps"
          :key="step.title"
          v-reveal.up="index * 150"
          class="step"
        >
          <span class="step-node" aria-hidden="true">{{ index + 1 }}</span>
          <div class="glass-item step-card">
            <span class="step-ghost" aria-hidden="true">0{{ index + 1 }}</span>
            <span class="glass-icon mb-4"><AppIcon :name="step.icon" /></span>
            <h3 class="text-xl font-bold text-white">{{ step.title }}</h3>
            <p class="mt-2 text-sm text-white/75">{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <!-- FAQ: an introduction card beside the questions -->
  <section class="relative isolate px-6 pb-24">
    <div class="faq-grid mx-auto max-w-368">
      <aside v-reveal.up class="faq-intro">
        <span class="faq-mark" aria-hidden="true">?</span>
        <p class="eyebrow text-white/80!">FAQ</p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-white">Common questions</h2>
        <p class="mt-4 text-white/85">
          Quick answers about who we support, where we work and how we plan. Can't find yours?
        </p>
        <RouterLink to="/contact" class="btn-light mt-6">Ask our team</RouterLink>
      </aside>

      <div class="space-y-3">
        <div
          v-for="(faq, index) in faqs"
          :key="faq.question"
          v-reveal.up="index * 70"
          class="faq-item"
          :class="{ open: openFaq === index }"
        >
          <h3 class="font-sans">
            <button
              type="button"
              class="flex w-full items-center gap-4 px-5 py-4 text-left font-semibold"
              :aria-expanded="openFaq === index"
              :aria-controls="`faq-${index}`"
              @click="toggleFaq(index)"
            >
              <span class="faq-num" aria-hidden="true">{{
                String(index + 1).padStart(2, '0')
              }}</span>
              <span class="flex-1">{{ faq.question }}</span>
              <span class="faq-toggle" aria-hidden="true"></span>
            </button>
          </h3>
          <Transition name="fade">
            <p v-show="openFaq === index" :id="`faq-${index}`" class="faq-answer">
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

<style scoped>
/* IT solutions: full-width photo behind each caption */
.solution-body {
  padding-block: 2.5rem;
}
/* near-black, laid over the photo behind the text */
.scrim {
  background: rgb(8 10 14 / 0.66);
}

/* the item boxes and icons use .glass-item and .glass-icon from main.css */

@media (min-width: 1024px) {
  /* Same height as when the photo sat beside the caption: at least a 4:3 photo in one of the
     two columns, otherwise as tall as the caption needs. */
  .solution-body {
    min-height: calc((min(100vw - 3rem, 72rem) - 3.5rem) / 2 * 0.75);
    padding-block: 1.25rem;
  }
  .caption-right .caption {
    grid-column: 2;
  }
  /* the fade is solid behind the caption column (which ends 1.75rem from the page centre)
     and clears over the next 18rem towards the photo side */
  .caption-right .scrim {
    background: linear-gradient(
      to left,
      rgb(8 10 14 / 0.78) calc(50% - 1rem),
      rgb(8 10 14 / 0.55) calc(50% + 4rem),
      rgb(8 10 14 / 0.2) calc(50% + 11rem),
      rgb(8 10 14 / 0) calc(50% + 18rem)
    );
  }
  .caption-left .scrim {
    background: linear-gradient(
      to right,
      rgb(8 10 14 / 0.78) calc(50% - 1rem),
      rgb(8 10 14 / 0.55) calc(50% + 4rem),
      rgb(8 10 14 / 0.2) calc(50% + 11rem),
      rgb(8 10 14 / 0) calc(50% + 18rem)
    );
  }
}

/* IT support: tall cards (same as "What we do" on Home); a swipe row on phones */
.service-row {
  display: flex;
  gap: 1rem;
  margin-inline: -1.5rem;
  padding: 0.5rem 1.5rem 1.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 1.5rem;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}
.service-row::-webkit-scrollbar {
  display: none;
}
.service-slot {
  flex: 0 0 82%;
  height: 34rem;
  scroll-snap-align: start;
}
.service-slot:nth-child(even) {
  margin-top: 1.5rem;
}
@media (min-width: 640px) {
  .service-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    margin-inline: 0;
    padding: 0;
    overflow: visible;
  }
  .service-slot {
    height: 33rem;
  }
  .service-slot:nth-child(even) {
    margin-top: 3rem;
  }
}
@media (min-width: 1024px) {
  .service-row {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
    align-items: start;
  }
  .service-slot {
    height: auto;
    aspect-ratio: 0.52;
  }
  .service-slot:nth-child(1) {
    margin-top: 2.5rem;
  }
  .service-slot:nth-child(2) {
    margin-top: 0;
  }
  .service-slot:nth-child(3) {
    margin-top: 4.5rem;
  }
  .service-slot:nth-child(4) {
    margin-top: 1.25rem;
  }
}

/* How we work: dark panel, same look as the About page panels */
.work {
  border-radius: 0.75rem;
  background: #08090c;
  color: #fff;
  padding: 3rem 1.5rem 2.5rem;
  box-shadow: 0 20px 50px -20px rgb(8 10 14 / 0.5);
}
.work-glow {
  background:
    radial-gradient(40rem 22rem at 85% -10%, rgb(255 122 26 / 0.28), transparent 70%),
    radial-gradient(34rem 20rem at 5% 110%, rgb(225 29 46 / 0.26), transparent 70%);
}
.steps {
  position: relative;
  display: grid;
  gap: 1.5rem;
}
.step {
  position: relative;
  padding-left: 3.25rem;
}
.step-node {
  position: absolute;
  left: 0;
  top: 1.25rem;
  z-index: 1;
  display: flex;
  height: 2.25rem;
  width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  font: 700 0.95rem var(--font-display);
  color: #fff;
  background: linear-gradient(135deg, var(--color-brand-red), var(--color-brand-orange));
  box-shadow:
    0 0 0 5px rgb(255 122 26 / 0.15),
    0 0 24px rgb(255 122 26 / 0.45);
}
/* vertical path on phones */
.step:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 1.1rem;
  top: 3.5rem;
  bottom: -2.75rem;
  width: 2px;
  background: linear-gradient(to bottom, rgb(255 122 26 / 0.7), rgb(255 122 26 / 0.05));
}
.step-card {
  --accent: #e0803a;
  position: relative;
  overflow: hidden;
  height: 100%;
  padding: 1.5rem;
  transition:
    transform 0.3s,
    border-color 0.3s,
    background-color 0.3s;
}
.step-card:hover {
  transform: translateY(-4px);
}
/* big outlined number in the corner */
.step-ghost {
  position: absolute;
  right: 0.75rem;
  top: -0.5rem;
  font: 700 5rem/1 var(--font-display);
  color: transparent;
  -webkit-text-stroke: 1px rgb(255 255 255 / 0.14);
  pointer-events: none;
}
@media (min-width: 768px) {
  .work {
    padding: 3.5rem 2.5rem 3rem;
  }
  .steps {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
  }
  .step {
    padding: 3.25rem 0 0;
  }
  .step-node {
    top: 0;
  }
  /* horizontal path: each step's line runs to the next dot */
  .step:not(:last-child)::before {
    left: 2.25rem;
    right: -1.25rem;
    top: 1.1rem;
    bottom: auto;
    width: auto;
    height: 2px;
    background: linear-gradient(to right, rgb(255 122 26 / 0.7), rgb(255 122 26 / 0.15));
  }
}

/* FAQ */
.faq-grid {
  display: grid;
  gap: 2rem;
}
.faq-intro {
  position: relative;
  overflow: hidden;
  align-self: start;
  border-radius: 0.75rem;
  padding: 2rem 1.75rem;
  background:
    radial-gradient(22rem 14rem at 100% 0%, rgb(255 190 120 / 0.35), transparent 70%),
    linear-gradient(145deg, var(--color-brand-red), #b3121f 55%, var(--color-brand-orange) 130%);
  box-shadow: 0 20px 40px -18px rgb(225 29 46 / 0.55);
}
.faq-mark {
  position: absolute;
  right: 0.5rem;
  bottom: -2.5rem;
  font: 700 12rem/1 var(--font-display);
  color: rgb(255 255 255 / 0.12);
  pointer-events: none;
}
.faq-item {
  border-radius: 0.75rem;
  border: 1px solid rgb(226 232 240);
  background: rgb(255 255 255 / 0.82);
  backdrop-filter: blur(8px);
  box-shadow: 0 1px 2px rgb(15 23 42 / 0.04);
  transition:
    border-color 0.3s,
    box-shadow 0.3s,
    background-color 0.3s;
}
.faq-item:hover {
  border-color: rgb(225 29 46 / 0.35);
  box-shadow: 0 10px 24px -14px rgb(225 29 46 / 0.35);
}
.faq-item.open {
  border-color: rgb(225 29 46 / 0.45);
  background: #fff;
  box-shadow:
    inset 4px 0 0 var(--color-brand-red),
    0 14px 30px -16px rgb(225 29 46 / 0.4);
}
.faq-num {
  display: flex;
  height: 2.25rem;
  width: 2.25rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  font: 700 0.8rem var(--font-display);
  letter-spacing: 0.05em;
  color: var(--color-brand-red);
  background: rgb(225 29 46 / 0.08);
  transition: all 0.3s;
}
.faq-item.open .faq-num {
  color: #fff;
  background: linear-gradient(135deg, var(--color-brand-red), var(--color-brand-orange));
}
.faq-toggle {
  position: relative;
  display: block;
  height: 1.75rem;
  width: 1.75rem;
  flex-shrink: 0;
  border-radius: 9999px;
  background: rgb(15 23 42 / 0.05);
}
.faq-toggle::before,
.faq-toggle::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0.7rem;
  height: 2px;
  margin: -1px 0 0 -0.35rem;
  background: var(--color-brand-red);
  transition: transform 0.3s;
}
.faq-toggle::after {
  transform: rotate(90deg);
}
.faq-item.open .faq-toggle::after {
  transform: rotate(0);
}
.faq-answer {
  padding: 0 1.25rem 1.25rem 4.5rem;
  color: rgb(71 85 105);
}
@media (min-width: 1024px) {
  .faq-grid {
    grid-template-columns: minmax(0, 24rem) 1fr;
    gap: 3rem;
  }
  .faq-intro {
    position: sticky;
    top: 7rem;
    padding: 2.5rem 2rem;
  }
}
</style>

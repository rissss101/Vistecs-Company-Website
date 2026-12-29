<script setup>
import AppIcon from '../components/AppIcon.vue'
import CtaBand from '../components/CtaBand.vue'
import HeroSection from '../components/HeroSection.vue'
import RevealSection from '../components/RevealSection.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ServiceCard from '../components/ServiceCard.vue'
import SmartImage from '../components/SmartImage.vue'
import TeamCard from '../components/TeamCard.vue'
import {
  about,
  approach,
  company,
  documents,
  milestones,
  offices,
  sectors,
  team,
  values,
} from '../data/company'

const facts = [
  { label: 'Registered name', value: company.name },
  { label: 'Registration no.', value: company.registrationNo },
  { label: 'Incorporated', value: company.incorporated },
  { label: 'Paid-up capital', value: company.paidUpCapital },
  {
    label: 'Branches',
    value: offices
      .filter((office) => office.type === 'Branch')
      .map((office) => office.state)
      .join(', '),
  },
]

// Our story: three figures from the company data, shown in glass boxes
const stats = [
  { label: 'Established', value: company.established },
  { label: 'Offices', value: offices.length },
  { label: 'Sectors', value: sectors.length },
]

// Company documents: the card title is the PDF's file name without ".pdf"
const documentCards = documents.map((doc) => ({
  ...doc,
  title: doc.file.replace(/\.pdf$/i, ''),
  href: encodeURI(`/Document/${doc.file}`),
}))
</script>

<template>
  <!-- Page header -->
  <HeroSection
    compact
    long
    title="Technology and consulting: professional IT support services for all industries."
    highlight="all industries"
    subtitle="Since 2020, Vistecs has given SMEs, Government, GLCs and private companies people-oriented, one-stop IT solutions."
  />

  <!-- Our story, corporate information and how we support you: three photo panels of the same
       width as the cards below (the wide page width, as "What we do" on the Home page), with
       the same corners, padding and spacing. Only the hero above and the contact band below
       run the full width of the screen.
       On phones each photo is a band across the top of its panel, with the text below. -->
  <div class="relative isolate space-y-8 px-6 pt-20 md:space-y-10">
    <!-- Our story: the text keeps a fixed width on the left, the office photo fills the rest -->
    <section class="panel story pt-64 lg:pt-14">
      <SmartImage
        src="/images/about-office.jpg"
        alt="The Vistecs team at work"
        icon="support"
        position="center 45%"
        class="story-photo absolute! -z-20"
      />
      <div class="story-fade absolute inset-0 -z-10" aria-hidden="true"></div>

      <div class="grid lg:grid-cols-[minmax(0,32rem)_1fr]">
        <div v-reveal.left>
          <SectionHeading
            light
            align="left"
            class="mb-4"
            eyebrow="Our story"
            title="About Vistecs"
            highlight="Vistecs"
          />
          <p v-for="paragraph in about" :key="paragraph" class="mb-4 text-white/85">
            {{ paragraph }}
          </p>
          <dl class="mt-8 grid grid-cols-3 gap-3">
            <div v-for="stat in stats" :key="stat.label" class="glass-item p-3 sm:p-4">
              <dt class="text-[0.65rem] tracking-wide text-white/65 uppercase sm:text-xs">
                {{ stat.label }}
              </dt>
              <dd class="mt-1 font-display text-2xl font-bold text-white md:text-3xl">
                {{ stat.value }}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Corporate information + offices: the bridge photo shows clear across the top of the
       panel and darkens behind the text -->
    <section class="panel corporate pt-44 md:pt-52">
      <SmartImage
        src="/images/about-corporate.jpg"
        icon="building"
        position="center 30%"
        class="absolute! inset-0 -z-20"
      />
      <div class="corporate-fade absolute inset-0 -z-10" aria-hidden="true"></div>

      <div class="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div v-reveal.left>
          <h2 class="mb-2 text-2xl font-bold">Corporate information</h2>
          <dl class="divide-y divide-white/15">
            <div
              v-for="fact in facts"
              :key="fact.label"
              class="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6"
            >
              <dt class="shrink-0 text-sm text-white/65">{{ fact.label }}</dt>
              <dd class="font-semibold sm:text-right">{{ fact.value }}</dd>
            </div>
          </dl>
        </div>

        <div v-reveal.right>
          <h2 class="mb-5 text-2xl font-bold">Our offices</h2>
          <ul class="space-y-3">
            <li
              v-for="office in offices"
              :key="office.state"
              class="glass-item flex items-center gap-4 p-4"
            >
              <span class="glass-icon">
                <AppIcon :name="office.type === 'Headquarters' ? 'building' : 'pin'" />
              </span>
              <div>
                <p class="text-xs font-semibold tracking-[0.2em] text-[#ff9b8f] uppercase">
                  {{ office.type }}
                </p>
                <h3 class="font-bold">{{ office.state }}</h3>
                <p v-if="office.address" class="mt-1 text-sm text-white/75">{{ office.address }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- How we support you: the lighthouse fills the panel, the text keeps a fixed width on
         the right -->
    <section class="panel support pt-64 lg:pt-14">
      <SmartImage
        src="/images/about-support.jpg"
        alt="A lighthouse at dusk"
        icon="support"
        position="25% center"
        class="support-photo absolute! inset-0 -z-20"
      />
      <div class="support-fade absolute inset-0 -z-10" aria-hidden="true"></div>

      <div class="grid lg:grid-cols-[1fr_minmax(0,34rem)]">
        <div class="lg:col-start-2">
          <SectionHeading
            v-reveal.up
            light
            align="left"
            class="mb-8"
            title="How we support you"
            highlight="support you"
          />
          <ul class="space-y-4">
            <li
              v-for="(item, index) in approach"
              :key="item.title"
              v-reveal.up="index * 100"
              class="glass-item flex gap-4 p-4"
            >
              <span class="glass-icon"><AppIcon :name="item.icon" /></span>
              <div>
                <h3 class="font-bold text-white">{{ item.title }}</h3>
                <p class="mt-1 text-sm text-white/80">{{ item.text }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>

  <!-- Values: a photo card for each, the middle one set lower -->
  <section class="px-6 py-20">
    <div class="mx-auto max-w-368">
      <SectionHeading v-reveal.up class="mb-10" title="What we stand for" highlight="stand for" />
      <div class="value-row">
        <div
          v-for="(value, index) in values"
          :key="value.title"
          v-reveal.up="index * 120"
          class="value-slot"
        >
          <ServiceCard
            overlay
            :icon="value.icon"
            :title="value.title"
            :description="value.text"
            :image="value.image"
            :image-position="value.position"
            :accent="value.accent"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- Company documents: tall cards like "What we do" on the Home page (a row that swipes
       sideways on phones). Each card opens its PDF from /public/Document/ in a new tab. -->
  <section class="px-6 pb-20">
    <div class="mx-auto max-w-368">
      <SectionHeading
        v-reveal.up
        class="mb-10"
        title="Company documents"
        highlight="documents"
        subtitle="Our registrations and company profile. Select a document to open the PDF in a new tab."
      />
      <div class="doc-row">
        <div
          v-for="(doc, index) in documentCards"
          :key="doc.file"
          v-reveal.up="index * 100"
          class="doc-slot"
        >
          <a
            :href="doc.href"
            target="_blank"
            rel="noopener"
            class="doc-link block h-full rounded-xl"
            :aria-label="`${doc.title} (PDF, opens in a new tab)`"
          >
            <ServiceCard
              overlay
              :title="doc.title"
              :description="doc.caption"
              :image="doc.image"
              :image-position="doc.position"
            >
              <span class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
                Open PDF <span aria-hidden="true">↗</span>
              </span>
            </ServiceCard>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Timeline: appears once data/company.js has milestones -->
  <section v-if="milestones.length" class="px-6 py-20">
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
            class="absolute top-1 left-0 h-[15px] w-[15px] rounded-full bg-brand-red ring-4 ring-brand-red/15"
            aria-hidden="true"
          ></span>
          <p class="font-display font-bold text-brand-red">{{ milestone.year }}</p>
          <p class="text-slate-600">{{ milestone.text }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- Team: appears once data/company.js has team members -->
  <RevealSection v-if="team.length" class="border-t border-slate-200 px-6 py-20" direction="left">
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

<style scoped>
/* The three photo panels: the wide page width (as the value and document cards below),
   the same corners, shadow and padding. The top padding of each is set in the template
   (only the sides and bottom are set here, so the two don't clash): on phones it leaves
   room for the photo band. */
.panel {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  max-width: 92rem;
  margin-inline: auto;
  border-radius: 0.75rem;
  padding-inline: 1rem;
  padding-bottom: 1.5rem;
  color: #fff;
  background: #08090c;
  box-shadow:
    0 10px 15px -3px rgb(0 0 0 / 0.1),
    0 4px 6px -4px rgb(0 0 0 / 0.1);
}
@media (min-width: 640px) {
  .panel {
    padding-inline: 1.5rem;
    padding-bottom: 2rem;
  }
}
@media (min-width: 768px) {
  .panel {
    padding-inline: 2.5rem;
    padding-bottom: 2.5rem;
  }
}
@media (min-width: 1024px) {
  .panel {
    padding-inline: 3rem;
    padding-bottom: 3.5rem;
  }
}

/* Our story: a warm beige taken from the office photo, hinted in the glass */
.story {
  --accent: #b9a58f;
}
/* phones and tablets: the photo is a band across the top, fading into the near-black */
.story-photo {
  inset: 0 0 auto 0;
  height: 20rem;
}
.story-fade {
  background: linear-gradient(
    to bottom,
    rgb(8 9 12 / 0.1),
    rgb(8 9 12 / 0.45) 12rem,
    #08090c 20rem
  );
}
@media (min-width: 1024px) {
  /* the text column runs from 3rem to 35rem; the photo starts under its right edge and
     fills the rest. Solid behind the text, clearing towards the photo. */
  .story-photo {
    inset: 0 0 0 auto;
    width: calc(100% - 30rem);
    height: auto;
  }
  .story-fade {
    background: linear-gradient(
      to right,
      #08090c 30rem,
      rgb(8 9 12 / 0.7) 35rem,
      rgb(8 9 12 / 0.25) 42rem,
      rgb(8 9 12 / 0) 48rem
    );
  }
}

/* Corporate information + offices: the bridge shows clear at the top and darkens behind
   the text (fixed lengths, so it holds when the two columns stack on phones) */
.corporate {
  --accent: #a9b4bd;
}
.corporate-fade {
  background: linear-gradient(
    to bottom,
    rgb(8 10 14 / 0.05),
    rgb(8 10 14 / 0.35) 7rem,
    rgb(8 10 14 / 0.8) 15rem,
    rgb(8 10 14 / 0.88)
  );
}

/* How we support you: a cool grey taken from the black-and-white photo, hinted in the glass */
.support {
  --accent: #a9b4bd;
}
/* phones and tablets: the photo is a band across the top, fading into the near-black */
.support-photo {
  bottom: auto;
  height: 20rem;
}
.support-fade {
  background: linear-gradient(
    to bottom,
    rgb(8 9 12 / 0.1),
    rgb(8 9 12 / 0.35) 11rem,
    #08090c 20rem
  );
}
@media (min-width: 1024px) {
  .support-photo {
    bottom: 0;
    height: auto;
  }
  /* solid behind the text column (the right 3rem + 34rem), clearing towards the lighthouse */
  .support-fade {
    background: linear-gradient(
      to left,
      rgb(8 9 12 / 0.8) 38rem,
      rgb(8 9 12 / 0.55) 43rem,
      rgb(8 9 12 / 0.2) 50rem,
      rgb(8 9 12 / 0) 57rem
    );
  }
}

/* What we stand for: tall photo cards */
.value-row {
  display: grid;
  gap: 1.5rem;
}
.value-slot {
  height: 24rem;
}
@media (min-width: 768px) {
  .value-row {
    grid-template-columns: repeat(3, 1fr);
    align-items: start;
  }
  .value-slot {
    height: 30rem;
  }
  .value-slot:nth-child(2) {
    margin-top: 3rem;
  }
}
@media (min-width: 1024px) {
  .value-slot {
    height: 32rem;
  }
}

/* Company documents: tall cards, each stepped down by a different amount (as "What we do") */

/* phones: a row that swipes sideways and snaps to each card; it runs to the screen edges */
.doc-row {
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
.doc-row::-webkit-scrollbar {
  display: none;
}
.doc-slot {
  flex: 0 0 78%;
  height: 30rem;
  scroll-snap-align: start;
}
.doc-slot:nth-child(even) {
  margin-top: 1.5rem;
}
/* the card lifts a little on hover and shows a ring when reached with the keyboard */
.doc-link {
  transition: translate 0.3s ease;
}
.doc-link:hover {
  translate: 0 -0.25rem;
}
.doc-link:focus-visible {
  outline: 2px solid var(--color-brand-red);
  outline-offset: 4px;
}
@media (prefers-reduced-motion: reduce) {
  .doc-link:hover {
    translate: none;
  }
}

/* tablets: two columns, the right one set lower */
@media (min-width: 640px) {
  .doc-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    margin-inline: 0;
    padding: 0;
    overflow: visible;
    align-items: start;
  }
  .doc-slot {
    height: 32rem;
  }
  .doc-slot:nth-child(even) {
    margin-top: 3rem;
  }
}

/* laptops: three in a row */
@media (min-width: 1024px) {
  .doc-row {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }
  .doc-slot:nth-child(n) {
    margin-top: 0;
  }
  .doc-slot:nth-child(3n + 1) {
    margin-top: 2.5rem;
  }
  .doc-slot:nth-child(3n) {
    margin-top: 4.5rem;
  }
}

/* desktops: all five in one row, the height following the width */
@media (min-width: 1280px) {
  .doc-row {
    grid-template-columns: repeat(5, 1fr);
  }
  .doc-slot {
    height: auto;
    aspect-ratio: 0.58;
  }
  .doc-slot:nth-child(n) {
    margin-top: 0;
  }
  .doc-slot:nth-child(5n + 1) {
    margin-top: 2.5rem;
  }
  .doc-slot:nth-child(5n + 3) {
    margin-top: 4.5rem;
  }
  .doc-slot:nth-child(5n + 4) {
    margin-top: 1.25rem;
  }
  .doc-slot:nth-child(5n) {
    margin-top: 3rem;
  }
}
</style>

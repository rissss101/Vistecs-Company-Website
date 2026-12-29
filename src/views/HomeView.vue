<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import CtaBand from '../components/CtaBand.vue'
import HeroSection from '../components/HeroSection.vue'
import PartnerMarquee from '../components/PartnerMarquee.vue'
import RevealSection from '../components/RevealSection.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ServiceCard from '../components/ServiceCard.vue'
import SmartImage from '../components/SmartImage.vue'
import { about, company, sectors, values } from '../data/company'
import { services } from '../data/services'
</script>

<template>
  <HeroSection
    eyebrow="Technology | Consulting"
    title="Reliable IT Solutions for Growing Businesses"
    highlight="Growing Businesses"
    subtitle="High-quality IT support and one-stop solutions. From now on, your IT concerns are Vistecs business."
    cta-label="Request a Consultation"
    cta-to="/contact"
    secondary-label="See our services"
    secondary-to="/services"
  >
    <!-- Year established, framed by two lines of light -->
    <div class="mx-auto flex max-w-xl items-center gap-6">
      <span
        class="h-px flex-1 bg-linear-to-r from-transparent to-brand-red/60"
        aria-hidden="true"
      ></span>
      <dl class="flex flex-col items-center px-2">
        <dt class="order-2 mt-1 text-xs font-semibold tracking-[0.35em] text-slate-800 uppercase">
          Established
        </dt>
        <dd class="font-display text-4xl font-bold">{{ company.established }}</dd>
      </dl>
      <span
        class="h-px flex-1 bg-linear-to-l from-transparent to-brand-red/60"
        aria-hidden="true"
      ></span>
    </div>
  </HeroSection>

  <!-- Core support services; the Services page has the full detail -->
  <RevealSection class="relative isolate px-6 py-20" direction="up" min-height="32rem">
    <div class="mx-auto max-w-368">
      <SectionHeading class="mb-12" eyebrow="Our services" title="What we do" highlight="we do" />
      <!-- Tall, phone-shaped cards, set at uneven heights so the row feels loose, not rigid.
           On phones they form a row you swipe sideways; the next card peeks in at the edge. -->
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
            :description="service.summary"
          />
        </div>
      </div>

      <div class="mt-10 text-center">
        <RouterLink to="/services" class="btn-secondary">View all services</RouterLink>
      </div>
    </div>
  </RevealSection>

  <!-- Why Vistecs: the skyline photo fills the full width; the text sits on the right over a
       dark fade, while the left shows the photo (as in the Services page solutions) -->
  <section class="why relative isolate overflow-hidden py-20">
    <SmartImage
      src="/images/kl-skyline.jpg"
      alt="Kuala Lumpur skyline"
      icon="building"
      class="why-photo absolute! inset-0 -z-20"
    />
    <div class="why-fade absolute inset-0 -z-10" aria-hidden="true"></div>

    <div class="mx-auto grid max-w-300 items-center px-6 lg:grid-cols-2 lg:gap-14">
      <div v-reveal.right class="lg:col-start-2">
        <SectionHeading
          light
          align="left"
          eyebrow="Why Vistecs"
          title="Your IT concerns are our business"
          highlight="our business"
        />
        <p class="mt-4 text-white/85">{{ about[0] }}</p>
        <ul class="mt-8 space-y-4">
          <li v-for="value in values" :key="value.title" class="glass-item flex gap-4 p-4">
            <span class="glass-icon"><AppIcon :name="value.icon" /></span>
            <div>
              <h3 class="font-bold text-white">{{ value.title }}</h3>
              <p class="text-sm text-white/80">{{ value.text }}</p>
            </div>
          </li>
        </ul>
        <RouterLink to="/about" class="btn-secondary mt-8">More about us</RouterLink>
      </div>
    </div>
  </section>

  <!-- Who we support -->
  <section class="relative isolate px-6 py-20 text-center">
    <SectionHeading
      v-reveal.up
      title="Who we support"
      highlight="we support"
      subtitle="Professional information and technology support services for all industries."
    />
    <!-- A photo mosaic: the two towers (GLCs, private sector) stand tall at the sides, the
         other two sectors sit in wide tiles between them; each name sits on a dark fade -->
    <ul class="sector-grid mx-auto mt-12 max-w-6xl text-left">
      <li
        v-for="(sector, index) in sectors"
        :key="sector.name"
        v-reveal.up="index * 100"
        class="sector group relative isolate flex items-end overflow-hidden rounded-xl shadow-lg"
        :style="{ gridArea: sector.area }"
      >
        <SmartImage
          :src="sector.image"
          :alt="sector.name"
          icon="building"
          :position="sector.position"
          class="sector-photo absolute! inset-0 -z-20"
        />
        <div class="sector-fade absolute inset-0 -z-10" aria-hidden="true"></div>
        <h3 class="p-5 text-xl font-bold text-white md:p-6 md:text-2xl">{{ sector.name }}</h3>
      </li>
    </ul>
  </section>

  <!-- Our product partners: a line of logos that drifts sideways; each links to the brand -->
  <section class="pb-20 text-center">
    <div class="px-6">
      <SectionHeading
        v-reveal.up
        eyebrow="Our partners"
        title="Our product partners"
        highlight="partners"
        subtitle="The brands behind the solutions we deliver. Select a logo to visit the brand's website."
      />
    </div>
    <div v-reveal.up="150" class="mt-10">
      <PartnerMarquee />
    </div>
  </section>

  <!-- Call to action -->
  <CtaBand
    title="Ready to talk about your IT needs?"
    highlight="your IT needs?"
    subtitle="Drop us an email, pick up the phone or visit our office in Petaling Jaya."
    cta-label="Contact us"
  />
</template>

<style scoped>
/* What we do: tall cards (about the shape of a phone), each stepped down by a different amount */

/* phones: a row that swipes sideways and snaps to each card; it runs to the screen edges */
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
  flex: 0 0 78%;
  height: 30rem;
  scroll-snap-align: start;
}
.service-slot:nth-child(even) {
  margin-top: 1.5rem;
}

/* tablets: two columns, the right one set lower */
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
    height: 32rem;
  }
  .service-slot:nth-child(even) {
    margin-top: 3rem;
  }
}

/* laptops and desktops: four in a row, wider than before; the height follows the width */
@media (min-width: 1024px) {
  .service-row {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
    align-items: start;
  }
  .service-slot {
    height: auto;
    aspect-ratio: 0.58;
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

/* Who we support: photo mosaic */
.sector-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: repeat(4, 10rem);
  grid-template-areas:
    'sme sme'
    'glc private'
    'glc private'
    'gov gov';
}
@media (min-width: 768px) {
  .sector-grid {
    gap: 1.25rem;
    grid-template-columns: 1fr 1.8fr 1fr;
    grid-template-rows: repeat(2, 15rem);
    grid-template-areas:
      'glc sme private'
      'glc gov private';
  }
}
.sector-fade {
  background: linear-gradient(to top, rgb(8 10 14 / 0.8), rgb(8 10 14 / 0.25) 45%, transparent 70%);
}
/* a slow, gentle zoom on hover, as on the service cards */
.sector-photo {
  transition: scale 0.7s ease;
}
.sector:hover .sector-photo {
  scale: 1.05;
}
@media (prefers-reduced-motion: reduce) {
  .sector:hover .sector-photo {
    scale: none;
  }
}

/* Why Vistecs: a colour taken from the skyline photo (its blue sky), hinted in the glass */
.why {
  --accent: #8fb0e8;
}
.why-fade {
  background: rgb(8 10 14 / 0.66);
}
@media (min-width: 1024px) {
  /* the photo is drawn wider and shifted left, so both Petronas towers stand clear of the fade */
  .why-photo {
    left: -24%;
    width: 124%;
  }
  /* solid behind the text column (which starts 1.75rem right of the page centre), clearing
     over the next 18rem towards the photo on the left */
  .why-fade {
    background: linear-gradient(
      to left,
      rgb(8 10 14 / 0.78) calc(50% - 1rem),
      rgb(8 10 14 / 0.55) calc(50% + 4rem),
      rgb(8 10 14 / 0.2) calc(50% + 11rem),
      rgb(8 10 14 / 0) calc(50% + 18rem)
    );
  }
}
</style>

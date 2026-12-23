<script setup>
import { RouterLink } from 'vue-router'
import { company, contact } from '../data/company'
import { services } from '../data/services'
import AppIcon from './AppIcon.vue'
import AppLogo from './AppLogo.vue'

// Always shows the current year, so you never have to update it
const year = new Date().getFullYear()

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

// Show the first few service names, taken from the same data file
const serviceNames = services.slice(0, 4).map((service) => service.title)

function backToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="relative border-t border-white/10 bg-ink text-white/60">
    <!-- A beam of the hero's light along the top edge -->
    <div
      class="absolute inset-x-0 -top-px h-px bg-linear-to-r from-transparent via-brand-red to-transparent"
      aria-hidden="true"
    ></div>

    <div class="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
      <!-- Brand -->
      <div>
        <RouterLink to="/" aria-label="Vistecs home" class="inline-block">
          <AppLogo stacked mark-class="h-16" class="text-white/80" />
        </RouterLink>
        <p class="mt-4 text-sm">
          Technology and consulting: IT support, network, cloud and security solutions for all
          industries.
        </p>
      </div>

      <!-- Quick links -->
      <div>
        <h2 class="mb-3 font-bold text-white">Quick links</h2>
        <ul class="space-y-2 text-sm">
          <li v-for="link in quickLinks" :key="link.to">
            <RouterLink :to="link.to" class="transition hover:text-white">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- Services -->
      <div>
        <h2 class="mb-3 font-bold text-white">Services</h2>
        <ul class="space-y-2 text-sm">
          <li v-for="name in serviceNames" :key="name">
            <RouterLink to="/services" class="transition hover:text-white">{{ name }}</RouterLink>
          </li>
        </ul>
      </div>

      <!-- Contact (edit these in src/data/company.js) -->
      <div>
        <h2 class="mb-3 font-bold text-white">Contact</h2>
        <address class="space-y-2 text-sm not-italic">
          <p class="flex items-start gap-2">
            <AppIcon name="pin" class="mt-0.5 shrink-0 text-brand-orange" />
            {{ contact.address }}
          </p>
          <p class="flex items-center gap-2">
            <AppIcon name="phone" class="shrink-0 text-brand-orange" />
            <a :href="`tel:${contact.phoneHref}`" class="transition hover:text-white">
              {{ contact.phone }}
            </a>
          </p>
          <p class="flex items-center gap-2">
            <AppIcon name="printer" class="shrink-0 text-brand-orange" />
            Fax: {{ contact.fax }}
          </p>
          <p class="flex items-center gap-2">
            <AppIcon name="mail" class="shrink-0 text-brand-orange" />
            <a :href="`mailto:${contact.email}`" class="transition hover:text-white">
              {{ contact.email }}
            </a>
          </p>
        </address>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 text-sm">
        <p>© {{ year }} {{ company.name }} ({{ company.registrationNo }}). All rights reserved.</p>
        <button type="button" class="shrink-0 transition hover:text-white" @click="backToTop">
          Back to top ↑
        </button>
      </div>
    </div>
  </footer>
</template>

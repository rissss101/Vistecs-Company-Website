<script setup>
import { RouterLink } from 'vue-router'
import { company, contact, offices } from '../data/company'
import { links } from '../data/navigation'
import { services } from '../data/services'
import AppIcon from './AppIcon.vue'
import AppLogo from './AppLogo.vue'

const serviceNames = services.map((service) => service.title)
const branches = offices.filter((office) => office.type === 'Branch').map((office) => office.state)

function backToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="border-t border-slate-200 bg-slate-50 text-slate-600">
    <div class="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
      <!-- Brand -->
      <div>
        <RouterLink to="/" aria-label="Vistecs home" class="inline-block">
          <AppLogo stacked mark-class="h-16" class="text-slate-600" />
        </RouterLink>
        <p class="mt-4 text-sm">
          Technology and consulting: IT support, network, cloud and security solutions for all
          industries.
        </p>
      </div>

      <!-- Quick links -->
      <div>
        <h2 class="mb-3 font-bold text-ink">Quick links</h2>
        <ul class="space-y-2 text-sm">
          <li v-for="link in links" :key="link.to">
            <RouterLink :to="link.to" class="transition hover:text-brand-red">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- Services -->
      <div>
        <h2 class="mb-3 font-bold text-ink">Services</h2>
        <ul class="space-y-2 text-sm">
          <li v-for="name in serviceNames" :key="name">
            <RouterLink to="/services" class="transition hover:text-brand-red">{{
              name
            }}</RouterLink>
          </li>
        </ul>
      </div>

      <!-- Contact (edit these in src/data/company.js) -->
      <div>
        <h2 class="mb-3 font-bold text-ink">Contact</h2>
        <address class="space-y-2 text-sm not-italic">
          <p class="flex items-start gap-2">
            <AppIcon name="pin" class="mt-0.5 shrink-0 text-brand-red" />
            {{ contact.address }}
          </p>
          <p class="flex items-center gap-2">
            <AppIcon name="building" class="shrink-0 text-brand-red" />
            Branches: {{ branches.join(' · ') }}
          </p>
          <p class="flex items-center gap-2">
            <AppIcon name="phone" class="shrink-0 text-brand-red" />
            <a :href="`tel:${contact.phoneHref}`" class="transition hover:text-brand-red">
              {{ contact.phone }}
            </a>
          </p>
          <p class="flex items-center gap-2">
            <AppIcon name="printer" class="shrink-0 text-brand-red" />
            Fax: {{ contact.fax }}
          </p>
          <p class="flex items-center gap-2">
            <AppIcon name="mail" class="shrink-0 text-brand-red" />
            <a :href="`mailto:${contact.email}`" class="transition hover:text-brand-red">
              {{ contact.email }}
            </a>
          </p>
        </address>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-slate-200">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 text-sm">
        <p>
          © {{ company.copyrightYears }} {{ company.name }} {{ company.registrationNo }}. All rights
          reserved.
        </p>
        <button type="button" class="shrink-0 transition hover:text-brand-red" @click="backToTop">
          Back to top ↑
        </button>
      </div>
    </div>
  </footer>
</template>

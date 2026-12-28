<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { links } from '../data/navigation'
import AppIcon from './AppIcon.vue'
import AppLogo from './AppLogo.vue'

const isOpen = ref(false)

// Transparent over the hero sky, solid white once the page is scrolled
const scrolled = ref(false)
function onScroll() {
  scrolled.value = window.scrollY > 8
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

// Also close the mobile menu on browser back/forward
const route = useRoute()
watch(
  () => route.path,
  () => (isOpen.value = false),
)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300"
    :class="
      scrolled || isOpen
        ? 'border-slate-200 bg-white/90 shadow-sm backdrop-blur-md'
        : 'border-transparent'
    "
    @keydown.esc="isOpen = false"
  >
    <nav class="mx-auto flex h-17 max-w-6xl items-center justify-between px-6">
      <RouterLink to="/" aria-label="Vistecs home" @click="isOpen = false">
        <AppLogo mark-class="h-11" class="text-slate-600" />
      </RouterLink>

      <!-- Desktop links -->
      <ul class="hidden gap-8 md:flex">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="relative block py-2 font-medium text-slate-600 transition after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-linear-to-r after:from-brand-red after:to-brand-orange after:transition-transform hover:text-ink hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:scale-x-100"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <!-- Mobile toggle -->
      <button
        type="button"
        class="-mr-2 p-2 text-2xl text-ink md:hidden"
        :aria-expanded="isOpen"
        aria-controls="mobile-menu"
        aria-label="Toggle menu"
        @click="isOpen = !isOpen"
      >
        <AppIcon :name="isOpen ? 'close' : 'menu'" />
      </button>
    </nav>

    <!-- Mobile menu -->
    <ul v-if="isOpen" id="mobile-menu" class="border-t border-slate-200 px-6 py-3 md:hidden">
      <li v-for="link in links" :key="link.to">
        <RouterLink
          :to="link.to"
          class="block py-2.5 text-slate-600 aria-[current=page]:font-semibold aria-[current=page]:text-brand-red"
          @click="isOpen = false"
        >
          {{ link.label }}
        </RouterLink>
      </li>
    </ul>
  </header>
</template>

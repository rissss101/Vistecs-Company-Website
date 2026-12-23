<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'
import AppLogo from './AppLogo.vue'

const isOpen = ref(false)
const links = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

// Transparent over the hero video, solid once the page is scrolled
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
      scrolled || isOpen ? 'border-white/10 bg-ink/85 backdrop-blur-md' : 'border-transparent'
    "
    @keydown.esc="isOpen = false"
  >
    <nav class="mx-auto flex h-17 max-w-6xl items-center justify-between px-6">
      <RouterLink to="/" aria-label="Vistecs home" @click="isOpen = false">
        <AppLogo mark-class="h-11" class="text-white/80" />
      </RouterLink>

      <!-- Desktop links -->
      <ul class="hidden gap-8 md:flex">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="relative block py-2 text-white/70 transition after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-linear-to-r after:from-brand-red after:to-brand-orange after:transition-transform hover:text-white hover:after:scale-x-100 aria-[current=page]:text-white aria-[current=page]:after:scale-x-100"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <!-- Mobile toggle -->
      <button
        type="button"
        class="-mr-2 p-2 text-2xl text-white md:hidden"
        :aria-expanded="isOpen"
        aria-controls="mobile-menu"
        aria-label="Toggle menu"
        @click="isOpen = !isOpen"
      >
        <AppIcon :name="isOpen ? 'close' : 'menu'" />
      </button>
    </nav>

    <!-- Mobile menu -->
    <ul v-if="isOpen" id="mobile-menu" class="border-t border-white/10 px-6 py-3 md:hidden">
      <li v-for="link in links" :key="link.to">
        <RouterLink
          :to="link.to"
          class="block py-2.5 text-white/70 aria-[current=page]:font-semibold aria-[current=page]:text-brand-orange"
          @click="isOpen = false"
        >
          {{ link.label }}
        </RouterLink>
      </li>
    </ul>
  </header>
</template>

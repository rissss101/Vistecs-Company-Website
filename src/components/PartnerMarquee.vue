<script setup>
import { partners } from '../data/partners'

// A single line of partner logos that drifts sideways and loops. The list is drawn twice so
// the loop has no gap; the second copy is hidden from screen readers and the keyboard.
// It pauses while the pointer is over it or a logo has focus, and with "reduce motion" it
// stops and can be scrolled by hand instead.
</script>

<template>
  <div class="marquee" aria-label="Our product partners">
    <ul class="track">
      <template v-for="copy in 2" :key="copy">
        <li v-for="partner in partners" :key="`${copy}-${partner.name}`" class="cell">
          <a
            :href="partner.url"
            target="_blank"
            rel="noopener"
            class="logo-link"
            :title="partner.name"
            :aria-label="`${partner.name} website (opens in a new tab)`"
            :aria-hidden="copy === 2 ? 'true' : undefined"
            :tabindex="copy === 2 ? -1 : undefined"
          >
            <img :src="partner.logo" :alt="partner.name" decoding="async" draggable="false" />
          </a>
        </li>
      </template>
    </ul>
  </div>
</template>

<style scoped>
.marquee {
  overflow: hidden;
  /* the logos fade in and out at the two edges */
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}
.track {
  display: flex;
  width: max-content;
  animation: slide 75s linear infinite;
}
/* the padding (not a gap) keeps both halves exactly the same width, so -50% loops cleanly */
.cell {
  flex: none;
  padding: 0.5rem 1.1rem;
}
.logo-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 8.5rem;
  height: 4rem;
  border-radius: 0.5rem;
  transition:
    scale 0.25s ease,
    filter 0.25s ease;
}
.logo-link img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.logo-link:hover,
.logo-link:focus-visible {
  scale: 1.12;
}
.logo-link:focus-visible {
  outline: 2px solid var(--color-brand-red);
  outline-offset: 2px;
}
.marquee:hover .track,
.marquee:focus-within .track {
  animation-play-state: paused;
}

@keyframes slide {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee {
    overflow-x: auto;
    mask-image: none;
  }
  .track {
    animation: none;
  }
  .logo-link:hover {
    scale: none;
  }
}
</style>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import HighlightText from './HighlightText.vue'

defineProps({
  title: { type: String, required: true },
  // Part of the title to color with the red-orange brand gradient
  highlight: String,
  subtitle: String,
  // Small label above the title
  eyebrow: String,
  // Primary button (hidden if no label is given)
  ctaLabel: String,
  ctaTo: { type: String, default: '/contact' },
  // Optional second button
  secondaryLabel: String,
  secondaryTo: String,
  // Smaller version for inner pages
  compact: { type: Boolean, default: false },
  // The title is a full sentence: set it a little smaller and wider so it fits in two lines
  long: { type: Boolean, default: false },
})

// Background photo: Sultan Abdul Samad Building, Kuala Lumpur.
// Two sizes of the same crop (2048x1229); the browser picks the one that fits the screen.
// To change the photo, replace both files and re-measure the numbers at the top of the <style>.
const photo = {
  src: '/images/sultan-abdul-samad.jpg',
  srcset: '/images/sultan-abdul-samad-1200.jpg 1200w, /images/sultan-abdul-samad.jpg 2048w',
  // Matches --photo-w below. Keep this in step with the preload in index.html.
  sizes: '(max-width: 767px) 130vw, 100vw',
}

// The photo is placed against the subtitle, so the subtitle sits on the photo's own sky.
// --below is how much of the text (buttons and so on) comes after the subtitle; the <style>
// uses it to work out the bottom padding. Layout sizes are used (not on-screen positions),
// so the reveal animations do not affect it.
const copy = ref(null)
const sub = ref(null)
const below = ref(0)
let observer
function measure() {
  const box = copy.value
  if (!box) return
  const end = sub.value ? sub.value.offsetTop + sub.value.offsetHeight : box.offsetHeight
  below.value = Math.max(0, box.offsetHeight - end)
}
onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  observer.observe(copy.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <!-- The caption sits on blue sky: the title on a painted sky that continues the photo's sky
       upwards, the subtitle on the photo's own sky, with the clock tower rising just below it.
       The top padding leaves room for the NavBar; the bottom padding is set in <style>. -->
  <section
    class="hero relative isolate overflow-hidden px-6 text-center text-ink"
    :class="
      compact ? 'hero-compact pt-[calc(var(--header-h)+3.5rem)]' : 'pt-[calc(var(--header-h)+4rem)]'
    "
    :style="{ '--below': below + 'px' }"
  >
    <div class="sky-base absolute inset-0 -z-10" aria-hidden="true">
      <div class="sky"></div>
      <img
        :src="photo.src"
        :srcset="photo.srcset"
        :sizes="photo.sizes"
        width="2048"
        height="1229"
        alt=""
        fetchpriority="high"
        class="photo"
      />
    </div>

    <div ref="copy" class="hero-copy relative mx-auto w-full max-w-5xl">
      <p v-if="eyebrow" v-reveal.up class="eyebrow mb-4">{{ eyebrow }}</p>
      <h1
        v-reveal.up
        class="mx-auto font-display font-bold tracking-tight"
        :class="[
          long ? 'max-w-4xl text-3xl md:text-[2.6rem] md:leading-[1.15]' : 'max-w-3xl',
          !long && (compact ? 'text-4xl md:text-5xl' : 'text-4xl md:text-6xl'),
        ]"
      >
        <HighlightText :text="title" :highlight="highlight" />
      </h1>

      <p
        v-if="subtitle"
        ref="sub"
        v-reveal.up="150"
        class="mx-auto mt-6 max-w-2xl text-lg text-slate-800"
      >
        {{ subtitle }}
      </p>

      <div
        v-if="ctaLabel || secondaryLabel"
        v-reveal.up="300"
        class="mt-8 flex flex-wrap justify-center gap-4"
      >
        <RouterLink v-if="ctaLabel" :to="ctaTo" class="btn-primary">
          {{ ctaLabel }}
        </RouterLink>
        <RouterLink v-if="secondaryLabel" :to="secondaryTo" class="btn-secondary">
          {{ secondaryLabel }}
        </RouterLink>
      </div>

      <!-- Anything placed between <HeroSection> tags appears here -->
      <div v-if="$slots.default" v-reveal.up="450" class="mt-4">
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
/*
  How the background is built
  ---------------------------
  .photo  keeps its shape and is --photo-w wide (wider than the screen on phones, so the building
          stays large); its height is --ratio x --photo-w. --show is how much of it, from the top,
          is visible; the rest is hidden below the hero's bottom edge.
          The clock-tower spire tip (the highest point near the text) is --spire of the way down.
          The bottom padding is worked out so the spire always lands --gap below the subtitle
          (the buttons and anything after them, --below high, sit over the building).
  .sky    the sky continued above the photo, up to the top of the page. It is as wide as the photo
          and starts from the photo's own top-edge colours (sampled left to right), turning to
          a clear light blue (--sky-top) higher up. The photo's top edge feathers into it.
*/
.hero {
  --ratio: 0.6001; /* photo height / width (1229 / 2048) */
  --spire: 0.09; /* clock-tower spire tip, from the top of the photo */
  --spire-x: 26.4%;
  --gap: 1.5rem;
  --photo-w: 130vw;
  --show: 1;
  --sky-top: #dce9f6;
  padding-bottom: max(
    1.5rem,
    calc(var(--gap) + (var(--show) - var(--spire)) * var(--ratio) * var(--photo-w) - var(--below))
  );
}
.hero-compact {
  --gap: 3rem;
  --show: 0.62;
}
@media (min-width: 768px) {
  .hero {
    --photo-w: 100vw;
    --show: 0.93;
  }
  .hero-compact {
    --show: 0.58;
  }
}

.sky-base {
  background: var(--sky-top);
}
.sky {
  position: absolute;
  top: 0;
  /* reaches down behind the photo's feathered top edge, so the two blend without a seam */
  bottom: calc((var(--show) - var(--spire)) * var(--ratio) * var(--photo-w));
  left: 50%;
  width: var(--photo-w);
  translate: -50% 0;
  /* the part of .sky hidden behind the photo's feathered top edge */
  --sky-under: calc(var(--spire) * var(--ratio) * var(--photo-w));
  --sky-blend: 9rem;
  background:
    /* light sky above, easing into the photo's colours over the last --sky-blend */
    linear-gradient(
      to top,
      rgb(150 172 204 / 0) var(--sky-under),
      rgb(156 182 214 / 0.45) calc(var(--sky-under) + var(--sky-blend) * 0.25),
      rgb(182 205 232 / 0.8) calc(var(--sky-under) + var(--sky-blend) * 0.5),
      rgb(208 225 243 / 0.96) calc(var(--sky-under) + var(--sky-blend) * 0.75),
      var(--sky-top) calc(var(--sky-under) + var(--sky-blend))
    ),
    /* the photo's top-edge sky, sampled from left to right */
    linear-gradient(
        to right,
        #6683a2,
        #6a87a5 10%,
        #7290ac 20%,
        #97a9bc 35%,
        #90a4bb 50%,
        #7b97b5 60%,
        #839bb9 70%,
        #7893b5 80%,
        #8a9dbb 90%,
        #8a9dbb
      );
}

.photo {
  position: absolute;
  left: 50%;
  bottom: calc((var(--show) - 1) * var(--ratio) * var(--photo-w));
  width: var(--photo-w);
  max-width: none;
  height: auto;
  translate: -50% 0;
  /* the photo's top edge feathers into the painted sky, ending just at the spire tip */
  --spire-at: calc(var(--spire) * 100%);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--spire-at));
  /* a slow, gentle zoom keeps the background alive, like the original hero animation;
     it grows from the spire tip, so the spire never moves towards the text */
  transform-origin: var(--spire-x) var(--spire-at);
  animation: drift 30s ease-in-out infinite alternate;
}
@keyframes drift {
  from {
    scale: 1;
  }
  to {
    scale: 1.05;
  }
}
@media (prefers-reduced-motion: reduce) {
  .photo {
    animation: none;
  }
}

/* on sky blue the brand red (#e11d2e) and its orange are too light, so the hero uses deeper
   shades of them: for the small red label, and for the red-to-orange words in the title */
.hero-copy .eyebrow {
  color: #b20e29;
}
.hero-copy :deep(.text-gradient) {
  background-image: linear-gradient(to right, #b20e29, #a8360b);
}
</style>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import HighlightText from './HighlightText.vue'

const props = defineProps({
  title: { type: String, required: true },
  // Part of the title to color with the red-orange brand gradient
  highlight: String,
  subtitle: String,
  // Primary button (hidden if no label is given)
  ctaLabel: String,
  ctaTo: { type: String, default: '/contact' },
  // Optional second button
  secondaryLabel: String,
  secondaryTo: String,
  // Smaller version for inner pages
  compact: { type: Boolean, default: false },
  // Background video, shared by every page (files live in /public/Video/)
  videoMp4: { type: String, default: '/Video/hero.mp4' },
  videoWebm: String,
  // First frame of the video: shown while it loads, or instead of it
  poster: { type: String, default: '/Video/hero-poster.jpg' },
})

// Only play the video for visitors who want motion and aren't on Data Saver
const showVideo = ref(false)
onMounted(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const saveData = navigator.connection?.saveData === true
  showVideo.value = !reduceMotion && !saveData && Boolean(props.videoMp4 || props.videoWebm)
})
</script>

<template>
  <!-- The top padding leaves room for the NavBar, which floats over the video -->
  <section
    class="relative isolate overflow-hidden bg-ink px-6 text-center text-white"
    :class="
      compact
        ? 'pt-[calc(var(--header-h)+5rem)] pb-20'
        : 'flex min-h-[calc(85svh+var(--header-h))] items-center justify-center pt-[calc(var(--header-h)+6rem)] pb-24 md:pt-[calc(var(--header-h)+8rem)] md:pb-32'
    "
  >
    <!-- ===== Animated background ===== -->
    <div class="absolute inset-0 -z-10" aria-hidden="true">
      <!-- 1. Optional video (sits under everything else) -->
      <video
        v-if="showVideo"
        class="absolute inset-0 h-full w-full object-cover opacity-50"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        disablepictureinpicture
        :poster="poster"
      >
        <source v-if="videoWebm" :src="videoWebm" type="video/webm" />
        <source v-if="videoMp4" :src="videoMp4" type="video/mp4" />
      </video>
      <!-- Still frame for reduced-motion and Data Saver visitors -->
      <img
        v-else-if="poster"
        :src="poster"
        alt=""
        class="absolute inset-0 h-full w-full object-cover opacity-50"
      />

      <!-- 2. Drifting red glows (pure CSS, loops forever)     -->
      <!-- <div class="blob blob-a"></div>
      <div class="blob blob-b"></div>
      <div class="blob blob-c"></div> -->

      <!-- 3. Faint moving grid for a "technology" feel -->
      <!-- <div class="grid-lines absolute inset-0"></div> -->

      <!-- 4. Dark fade: keeps text readable and blends into the page below -->
      <div class="absolute inset-0 bg-linear-to-b from-ink/50 via-transparent to-ink"></div>
    </div>

    <!-- ===== Content ===== -->
    <div class="mx-auto w-full max-w-5xl">
      <h1
        v-reveal.up
        class="mx-auto max-w-3xl font-display font-bold tracking-tight"
        :class="compact ? 'text-4xl md:text-5xl' : 'text-4xl md:text-6xl'"
      >
        <HighlightText :text="title" :highlight="highlight" />
      </h1>

      <p v-if="subtitle" v-reveal.up="150" class="mx-auto mt-6 max-w-2xl text-lg text-white/70">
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
      <div v-if="$slots.default" v-reveal.up="450" class="mt-12">
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Soft red glows that slowly drift around. Radial gradients are cheap to render. */
.blob {
  position: absolute;
  border-radius: 9999px;
  will-change: transform;
}
.blob-a {
  top: -14rem;
  left: -10rem;
  width: 46rem;
  height: 46rem;
  background: radial-gradient(circle, rgb(225 29 46 / 0.55), transparent 65%);
  animation: drift-a 18s ease-in-out infinite alternate;
}
.blob-b {
  right: -10rem;
  bottom: -16rem;
  width: 40rem;
  height: 40rem;
  background: radial-gradient(circle, rgb(255 90 30 / 0.35), transparent 65%);
  animation: drift-b 22s ease-in-out infinite alternate;
}
.blob-c {
  top: 30%;
  left: 40%;
  width: 28rem;
  height: 28rem;
  background: radial-gradient(circle, rgb(225 29 46 / 0.25), transparent 65%);
  animation: drift-c 26s ease-in-out infinite alternate;
}

@keyframes drift-a {
  to {
    transform: translate3d(22vw, 14vh, 0) scale(1.25);
  }
}
@keyframes drift-b {
  to {
    transform: translate3d(-24vw, -12vh, 0) scale(1.2);
  }
}
@keyframes drift-c {
  to {
    transform: translate3d(-16vw, 10vh, 0) scale(0.8);
  }
}

/* Grid that fades out toward the edges and slowly scrolls */
.grid-lines {
  background-image:
    linear-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgb(255 255 255 / 0.06) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse at center, black 25%, transparent 75%);
  animation: grid-pan 30s linear infinite;
}
@keyframes grid-pan {
  to {
    background-position: 56px 56px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .blob,
  .grid-lines {
    animation: none;
  }
}
</style>
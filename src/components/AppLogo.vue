<script setup>
import { useId } from 'vue'

defineProps({
  // show the "VISION & TECHNOLOGIES" caption next to the V
  tagline: { type: Boolean, default: true },
  // true = caption sits under the V instead of beside it (footer, narrow columns)
  stacked: { type: Boolean, default: false },
  // Tailwind height class for the V mark. The caption keeps its own readable size.
  markClass: { type: String, default: 'h-11' },
})

// unique ids so several logos on one page never clash
const id = useId()
</script>

<template>
  <span
    class="inline-flex"
    :class="stacked ? 'flex-col items-start gap-3' : 'items-center gap-4'"
    role="img"
    aria-label="Vistecs – Vision & Technologies"
  >
    <!-- V mark -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="16 12 120 106"
      class="w-auto shrink-0"
      :class="markClass"
      aria-hidden="true"
    >
      <defs>
        <linearGradient :id="`${id}-orange`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffa21f" />
          <stop offset="1" stop-color="#f7851c" />
        </linearGradient>
        <linearGradient :id="`${id}-red`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f0402a" />
          <stop offset="1" stop-color="#e02a30" />
        </linearGradient>
        <linearGradient :id="`${id}-right`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f45a26" />
          <stop offset="1" stop-color="#e0282e" />
        </linearGradient>
        <linearGradient :id="`${id}-deep`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d21f2a" />
          <stop offset="1" stop-color="#b30f1b" />
        </linearGradient>
      </defs>

      <polygon points="22,18 50,18 38,46" :fill="`url(#${id}-orange)`" />
      <polygon points="38,46 50,18 76,63 59,82" :fill="`url(#${id}-red)`" />
      <polygon points="59,82 76,63 76,112" :fill="`url(#${id}-deep)`" />
      <polygon points="102,18 130,18 113,48 76,63" :fill="`url(#${id}-right)`" />
      <polygon points="113,48 76,112 76,63" :fill="`url(#${id}-deep)`" />

      <!-- white band across the V, with VISTECS in black -->
      <polygon points="40.4,50 111.6,50 102.4,66 49.6,66" fill="#ffffff" />
      <text
        x="76"
        y="62"
        text-anchor="middle"
        font-family="Montserrat, Arial, sans-serif"
        font-weight="800"
        font-size="10"
        fill="#111111"
        textLength="46"
        lengthAdjust="spacingAndGlyphs"
      >
        VISTECS
      </text>
    </svg>

    <!-- Caption: real text, so it stays readable at any logo size.
         Its color is the CSS text color you put on <AppLogo>. -->
    <span
      v-if="tagline"
      class="whitespace-nowrap text-[0.65rem] font-medium uppercase tracking-[0.32em]"
      :class="stacked ? '' : 'max-[420px]:hidden'"
      style="font-family: Montserrat, Arial, sans-serif"
    >
      Vision &amp; Technologies
    </span>
  </span>
</template>
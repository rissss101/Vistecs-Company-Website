<script setup>
// A lightweight CSS version of what moves in the hero video: diagonal light
// beams, soft glowing orbs and a warm core. Much cheaper than more video.
// The parent element needs the classes "relative isolate".
defineProps({
  // where the cluster of light sits
  variant: {
    type: String,
    default: 'right',
    validator: (value) => ['right', 'left', 'center'].includes(value),
  },
})
</script>

<template>
  <div class="ambient" aria-hidden="true">
    <div class="cluster" :class="`cluster-${variant}`">
      <span class="core"></span>
      <span class="beam beam-1"></span>
      <span class="beam beam-2"></span>
      <span class="beam beam-3"></span>
      <span class="orb orb-1"></span>
      <span class="orb orb-2"></span>
      <span class="orb orb-3"></span>
    </div>
  </div>
</template>

<style scoped>
.ambient {
  position: absolute;
  inset: 0;
  z-index: -10;
  overflow: hidden;
  pointer-events: none;
  /* fade out at the top and bottom so neighbouring sections blend together */
  mask-image: linear-gradient(transparent, black 20%, black 80%, transparent);
}

.cluster {
  position: absolute;
  top: calc(50% - 18rem);
  width: 36rem;
  height: 36rem;
}
.cluster-right {
  right: -9rem;
}
.cluster-left {
  left: -12rem;
}
.cluster-center {
  left: 0;
  width: 100%;
}

.core {
  position: absolute;
  inset: 22%;
  border-radius: 9999px;
  background: radial-gradient(circle, rgb(225 29 46 / 0.22), transparent 70%);
  animation: core 8s ease-in-out infinite alternate;
}

.beam {
  position: absolute;
  height: 2px;
  border-radius: 9999px;
  rotate: 52deg; /* same slope as the beams in the video */
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-brand-red) 45%,
    var(--color-brand-orange) 60%,
    transparent
  );
  filter: drop-shadow(0 0 6px var(--color-brand-red));
  animation: beam 9s ease-in-out infinite alternate;
}
/* a second thin line beside the main beam, as in the video */
.beam-1::after {
  content: '';
  position: absolute;
  inset: 0;
  translate: 0 7px;
  background: inherit;
  opacity: 0.5;
}
.beam-1 {
  top: 62%;
  left: 28%;
  width: 24rem;
}
.beam-2 {
  top: 44%;
  left: 4%;
  width: 28rem;
  height: 10px;
  filter: blur(5px);
  animation-duration: 13s;
  animation-delay: -4s;
}
.beam-3 {
  top: 30%;
  left: 42%;
  width: 16rem;
  animation-duration: 11s;
  animation-delay: -7s;
}

.orb {
  position: absolute;
  aspect-ratio: 1;
  border-radius: 9999px;
  background: radial-gradient(
    circle,
    var(--color-brand-orange),
    var(--color-brand-red) 50%,
    transparent 72%
  );
  filter: drop-shadow(0 0 10px var(--color-brand-red));
  animation: orb 6s ease-in-out infinite alternate;
}
.orb-1 {
  top: 14%;
  left: 18%;
  width: 14px;
}
.orb-2 {
  top: 27%;
  left: 36%;
  width: 20px;
  animation-duration: 8s;
  animation-delay: -3s;
}
.orb-3 {
  top: 34%;
  left: 30%;
  width: 8px;
  animation-duration: 5s;
  animation-delay: -1s;
}

/* "center" is for centred text, so the light frames it instead of crossing it */
.cluster-center .core {
  inset: 22% calc(50% - 10rem);
}
.cluster-center .beam-1 {
  left: auto;
  right: -2%;
}
.cluster-center .beam-2 {
  left: -6%;
}
.cluster-center .beam-3 {
  left: 74%;
}
.cluster-center .orb-1 {
  left: 12%;
}
.cluster-center .orb-2 {
  left: 84%;
}
.cluster-center .orb-3 {
  left: 18%;
}

/* The beams travel along their own 52-degree axis */
@keyframes beam {
  from {
    translate: -1.5rem -1.9rem;
    opacity: 0.15;
  }
  to {
    translate: 1.5rem 1.9rem;
    opacity: 0.65;
  }
}
@keyframes orb {
  from {
    opacity: 0.2;
    scale: 0.8;
    translate: 0 6px;
  }
  to {
    opacity: 0.85;
    scale: 1.15;
    translate: 0 -6px;
  }
}
@keyframes core {
  from {
    opacity: 0.5;
    scale: 0.9;
  }
  to {
    opacity: 1;
    scale: 1.1;
  }
}

/* Keep text easy to read on small screens: no room beside the content,
   so the thin sharp beams are switched off and only the soft light stays */
@media (width < 64rem) {
  .cluster-center .beam-1,
  .cluster-center .beam-3 {
    display: none;
  }
}
@media (width < 40rem) {
  .ambient {
    opacity: 0.55;
  }
  .beam-1,
  .beam-3,
  .cluster-left .orb,
  .cluster-right .orb {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .beam,
  .orb,
  .core {
    animation: none;
    opacity: 0.5;
  }
}
</style>

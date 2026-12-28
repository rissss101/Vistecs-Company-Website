<script setup>
// The page background: soft, slowly drifting warm light (the morning glow of the hero sky)
// behind every page. It is fixed to the window, so it is never cut off at a section edge
// and the content scrolls over it. Used once, in App.vue.
// Sections that should show it must not set a solid background of their own.
</script>

<template>
  <div class="ambient" aria-hidden="true">
    <span class="glow glow-a"></span>
    <span class="glow glow-b"></span>
    <span class="glow glow-c"></span>
  </div>
</template>

<style scoped>
.ambient {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}
.glow {
  position: absolute;
  border-radius: 9999px;
  animation: drift 18s ease-in-out infinite alternate;
}
/* warm orange, top right */
.glow-a {
  top: -10rem;
  right: -12rem;
  width: 40rem;
  height: 40rem;
  background: radial-gradient(circle, rgb(255 122 26 / 0.12), transparent 65%);
}
/* soft red, bottom left */
.glow-b {
  bottom: -10rem;
  left: -10rem;
  width: 36rem;
  height: 36rem;
  background: radial-gradient(circle, rgb(225 29 46 / 0.08), transparent 65%);
  animation-duration: 24s;
  animation-delay: -8s;
}
/* a fainter orange, middle left */
.glow-c {
  top: 30%;
  left: -14rem;
  width: 30rem;
  height: 30rem;
  background: radial-gradient(circle, rgb(255 122 26 / 0.08), transparent 65%);
  animation-duration: 21s;
  animation-delay: -4s;
}

@keyframes drift {
  to {
    translate: 3rem 2rem;
    scale: 1.1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .glow {
    animation: none;
  }
}
</style>

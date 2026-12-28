<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
import AmbientBackground from './components/AmbientBackground.vue'
</script>

<template>
  <!-- the soft warm glow behind every page -->
  <AmbientBackground />
  <div class="flex min-h-screen flex-col">
    <NavBar />
    <main class="flex-1 overflow-x-clip">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page" mode="out-in">
          <div :key="route.path">
            <component :is="Component" />
          </div>
        </Transition>
      </RouterView>
    </main>
    <FooterBar />
  </div>
</template>

<script setup>
import { computed } from 'vue'

// Line icons that take the current text colour, so they always match the brand.
// An unknown name is printed as-is, so an emoji in the data files still works.
const props = defineProps({
  name: { type: String, required: true },
})

const ICONS = {
  // services
  cloud: ['M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.6 4.25 4.25 0 0 0 7 18Z'],
  shield: ['M12 3l8 3v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-3Z', 'M8.5 12l2.5 2.5 4.5-5'],
  cable: ['M7 3h10v8l-3 3h-4l-3-3V3Z', 'M10 3v4', 'M14 3v4', 'M12 14v7'],
  wifi: [
    'M2.5 9a14 14 0 0 1 19 0',
    'M5.5 12.5a9.5 9.5 0 0 1 13 0',
    'M8.8 16a4.8 4.8 0 0 1 6.4 0',
    'M12 19.5h.01',
  ],
  key: ['M8 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z', 'M12 12h9', 'M18 12v4', 'M21 12v3'],
  lock: ['M5 11h14v10H5z', 'M8 11V7a4 4 0 0 1 8 0v4', 'M12 15v2'],
  firewall: ['M3 5h18v14H3z', 'M3 9.7h18', 'M3 14.3h18', 'M9 5v4.7', 'M15 9.7v4.6', 'M9 14.3V19'],
  bug: [
    'M9 8a3 3 0 0 1 6 0',
    'M8 8h8v7a4 4 0 0 1-8 0V8Z',
    'M12 11v8',
    'M4 12h4',
    'M16 12h4',
    'M5 7l3 2',
    'M19 7l-3 2',
    'M5 19l3.5-2',
    'M19 19l-3.5-2',
  ],
  server: ['M4 4h16v6H4z', 'M4 14h16v6H4z', 'M7.5 7h.01', 'M7.5 17h.01', 'M12 7h5', 'M12 17h5'],
  support: [
    'M4 15v-3a8 8 0 0 1 16 0v3',
    'M4 13h3v6H6a2 2 0 0 1-2-2v-4Z',
    'M20 13h-3v6h1a2 2 0 0 0 2-2v-4Z',
    'M18 19c0 1.5-2 2-5 2',
  ],
  network: ['M9 3h6v5H9z', 'M3 16h6v5H3z', 'M15 16h6v5h-6z', 'M12 8v4', 'M6 16v-4h12v4'],
  backup: [
    'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3Z',
    'M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6',
    'M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
  ],
  // IT solutions
  shieldPulse: [
    'M12 3l8 3v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-3Z',
    'M7 12h2.5l1.5-3 2 6 1.5-3H17',
  ],
  wallFlame: [
    'M3 13h18v8H3z',
    'M3 17h18',
    'M8 13v4',
    'M15 17v4',
    'M12 3c1.8 2 3 3.4 3 5.2a3 3 0 0 1-6 0c0-1 .5-1.9 1.2-2.6.2 1 .8 1.6 1.6 1.8-.3-1.6-.3-2.9.2-4.4Z',
  ],
  virus: [
    'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z',
    'M12 2.5V7',
    'M12 17v4.5',
    'M2.5 12H7',
    'M17 12h4.5',
    'M5.3 5.3l3.2 3.2',
    'M15.5 15.5l3.2 3.2',
    'M18.7 5.3l-3.2 3.2',
    'M8.5 15.5l-3.2 3.2',
    'M10.5 11h.01',
    'M13.5 13.5h.01',
  ],
  ethernet: ['M5 6h14v10h-3v3H8v-3H5V6Z', 'M9 9v2.5', 'M12 9v2.5', 'M15 9v2.5'],
  tunnel: ['M3 20v-8a9 9 0 0 1 18 0v8', 'M7 20v-8a5 5 0 0 1 10 0v8', 'M12 20v-1', 'M12 16v-1'],
  layers: ['M12 3l9 4.5-9 4.5-9-4.5L12 3Z', 'M3 12l9 4.5 9-4.5', 'M3 16.5 12 21l9-4.5'],
  restore: ['M3.5 12a8.5 8.5 0 1 0 2.5-6', 'M3 3.5V8h4.5', 'M12 8v4.5l3 2'],
  cloudServer: [
    'M8 13h9a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.3 6 3.5 3.5 0 0 0 8 13Z',
    'M6 16h12v5H6z',
    'M9 18.5h.01',
    'M12 13v3',
  ],
  cloudLock: [
    'M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.6 4.25 4.25 0 0 0 7 18Z',
    'M10 12.5h4v3h-4z',
    'M10.8 12.5v-1a1.2 1.2 0 0 1 2.4 0v1',
  ],
  truck: [
    'M2 6h12v10H2z',
    'M14 9h4l3 3.5V16h-7',
    'M7.8 18a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0Z',
    'M18.8 18a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0Z',
  ],
  // company values
  chat: ['M4 5h16v11H9l-5 4V5Z', 'M8 9h8', 'M8 12h5'],
  wallet: ['M17 7V4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h15V7H5a2 2 0 0 1-2-2', 'M16 13.5h.01'],
  relocate: ['M4 8h13', 'M14 5l3 3-3 3', 'M20 16H7', 'M10 13l-3 3 3 3'],
  // contact details and interface
  // company documents
  document: [
    'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z',
    'M14 3v5h5',
    'M9 13h6',
    'M9 17h6',
  ],
  award: ['M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z', 'M8.2 13.6 7 21l5-3 5 3-1.2-7.4'],
  building: [
    'M3 21h18',
    'M5 21V4l8-2v19',
    'M13 8h6v13',
    'M8 7h2',
    'M8 11h2',
    'M8 15h2',
    'M16 12h.01',
    'M16 16h.01',
  ],
  printer: ['M7 9V3h10v6', 'M7 18H3v-9h18v9h-4', 'M7 14h10v7H7z'],
  globe: [
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',
    'M3 12h18',
    'M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z',
  ],
  pin: [
    'M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z',
    'M12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  ],
  mail: ['M3 5h18v14H3z', 'M3.5 6 12 13l8.5-7'],
  phone: [
    'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z',
  ],
  check: ['M5 12.5l5 5 9-10.5'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  close: ['M6 6l12 12', 'M18 6 6 18'],
}

const paths = computed(() => ICONS[props.name])
</script>

<template>
  <svg
    v-if="paths"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="d in paths" :key="d" :d="d" />
  </svg>
  <span v-else aria-hidden="true">{{ name }}</span>
</template>

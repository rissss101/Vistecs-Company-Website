<script setup>
import { ref, reactive, computed } from 'vue'
import AmbientBackground from '../components/AmbientBackground.vue'
import AppIcon from '../components/AppIcon.vue'
import HeroSection from '../components/HeroSection.vue'
import { company, contact } from '../data/company'
import { processSteps } from '../data/services'

// Address of our Node.js backend (the company-backend folder)
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

const form = reactive({ name: '', email: '', message: '' })

// 'idle' | 'sending' | 'success' | 'error'
const status = ref('idle')
const errorMessage = ref('')
const sentName = ref('')

const emailValid = computed(() => /^\S+@\S+\.\S+$/.test(form.email))
const canSubmit = computed(
  () => form.name.trim() && emailValid.value && form.message.trim() && status.value !== 'sending'
)

async function handleSubmit() {
  if (!canSubmit.value) return

  status.value = 'sending'
  errorMessage.value = ''

  try {
    const response = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: form.message,
      }),
    })

    if (response.ok) {
      sentName.value = form.name
      form.name = ''
      form.email = ''
      form.message = ''
      status.value = 'success'
    } else {
      const data = await response.json().catch(() => ({}))
      // Our backend sends { message, errors: { field: 'text' } }
      const fieldErrors = data.errors ? Object.values(data.errors).join(' ') : ''
      errorMessage.value =
        fieldErrors || data.message || 'We could not send your message. Please try again.'
      status.value = 'error'
    }
  } catch {
    errorMessage.value = 'Network problem. Check your connection and try again.'
    status.value = 'error'
  }
}
</script>

<template>
  <!-- Page header -->
  <HeroSection
    compact
    title="Contact us"
    highlight="us"
    subtitle="Transform your environment, engage your users and optimise your operations. Email us, call us or visit our office."
  />

  <section class="relative isolate px-6 py-16">
    <AmbientBackground variant="left" />
    <div class="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5">
      <div v-reveal.left class="surface self-start p-6 md:p-8 lg:col-span-3">
        <!-- Success -->
        <div
          v-if="status === 'success'"
          class="rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-6 text-emerald-100"
          role="status"
        >
          <p class="font-semibold">Message sent. Thanks, {{ sentName }}!</p>
          <p class="mt-1">We'll get back to you soon.</p>
          <button type="button" class="mt-4 font-semibold underline" @click="status = 'idle'">
            Send another message
          </button>
        </div>

        <!-- Form -->
        <form v-else class="space-y-5" @submit.prevent="handleSubmit">
          <div>
            <label for="name" class="mb-1.5 block text-sm font-medium text-white/80">Name</label>
            <input id="name" v-model="form.name" class="field" autocomplete="name" />
          </div>

          <div>
            <label for="email" class="mb-1.5 block text-sm font-medium text-white/80">Email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="field"
              autocomplete="email"
            />
            <p v-if="form.email && !emailValid" class="mt-1 text-sm text-red-400">
              Please enter a valid email address.
            </p>
          </div>

          <div>
            <label for="message" class="mb-1.5 block text-sm font-medium text-white/80">
              How can we help?
            </label>
            <textarea id="message" v-model="form.message" rows="5" class="field"></textarea>
          </div>

          <p
            v-if="status === 'error'"
            class="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-200"
            role="alert"
          >
            {{ errorMessage }}
          </p>

          <button :disabled="!canSubmit" class="btn-primary w-full sm:w-auto">
            {{ status === 'sending' ? 'Sending...' : 'Send message' }}
          </button>
        </form>
      </div>

      <div v-reveal.right="150" class="lg:col-span-2">
        <h2 class="mb-6 text-2xl font-bold">What happens <span class="text-gradient">next</span></h2>
        <ol class="space-y-5">
          <li v-for="(step, index) in processSteps" :key="step.title" class="flex gap-4">
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-red/50 bg-brand-red/10 font-display text-sm font-bold text-brand-orange"
            >
              {{ index + 1 }}
            </span>
            <div>
              <h3 class="font-bold">{{ step.title }}</h3>
              <p class="text-sm text-white/60">{{ step.text }}</p>
            </div>
          </li>
        </ol>

        <address class="mt-8 space-y-3 border-t border-white/10 pt-6 text-white/70 not-italic">
          <p class="font-semibold text-white">
            {{ company.name }}
            <span class="text-sm font-normal text-white/60">({{ company.registrationNo }})</span>
          </p>
          <p class="flex items-start gap-3">
            <AppIcon name="pin" class="mt-0.5 shrink-0 text-xl text-brand-orange" />
            {{ contact.address }}
          </p>
          <p class="flex items-center gap-3">
            <AppIcon name="phone" class="shrink-0 text-xl text-brand-orange" />
            <a :href="`tel:${contact.phoneHref}`" class="transition hover:text-white">
              {{ contact.phone }}
            </a>
          </p>
          <p class="flex items-center gap-3">
            <AppIcon name="printer" class="shrink-0 text-xl text-brand-orange" />
            Fax: {{ contact.fax }}
          </p>
          <p class="flex items-center gap-3">
            <AppIcon name="mail" class="shrink-0 text-xl text-brand-orange" />
            <a :href="`mailto:${contact.email}`" class="transition hover:text-white">
              {{ contact.email }}
            </a>
          </p>
          <p class="flex items-center gap-3">
            <AppIcon name="globe" class="shrink-0 text-xl text-brand-orange" />
            <a :href="`https://${contact.website}`" class="transition hover:text-white">
              {{ contact.website }}
            </a>
          </p>
        </address>
      </div>
    </div>
  </section>
</template>
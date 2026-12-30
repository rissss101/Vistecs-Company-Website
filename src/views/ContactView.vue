<script setup>
import { ref, reactive, computed } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import HeroSection from '../components/HeroSection.vue'
import { company, contact, offices } from '../data/company'
import { processSteps } from '../data/services'

// website: the hidden honeypot field. People never see it; bots that fill in every field do,
// and the server then quietly drops their message.
const form = reactive({ name: '', email: '', message: '', website: '' })

// 'idle' | 'sending' | 'success' | 'error'
const status = ref('idle')
const errorMessage = ref('')
const sentName = ref('')

const emailValid = computed(() => /^\S+@\S+\.\S+$/.test(form.email))
const canSubmit = computed(
  () => form.name.trim() && emailValid.value && form.message.trim() && status.value !== 'sending',
)

async function handleSubmit() {
  if (!canSubmit.value) return

  status.value = 'sending'
  errorMessage.value = ''

  try {
    // public/api/contact.php, uploaded with the site, sends the email
    const response = await fetch('/api/contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: form.message,
        website: form.website,
      }),
    })

    if (response.ok) {
      sentName.value = form.name
      form.name = ''
      form.email = ''
      form.message = ''
      form.website = ''
      status.value = 'success'
    } else {
      const data = await response.json().catch(() => ({}))
      // The server sends { message, errors: { field: 'text' } }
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
const branches = offices.filter((office) => office.type === 'Branch').map((office) => office.state)
</script>

<template>
  <!-- Page header -->
  <HeroSection
    compact
    title="Contact us"
    highlight="us"
    subtitle="Transform your environment, engage your users and optimise your operations. Email us, call us or visit our office."
  />

  <section class="relative isolate px-6 py-20">
    <div class="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5">
      <div v-reveal.left class="surface self-start p-6 md:p-8 lg:col-span-3">
        <h2 class="mb-6 text-2xl font-bold">
          Send us a <span class="text-gradient">message</span>
        </h2>

        <!-- Success -->
        <div
          v-if="status === 'success'"
          class="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-emerald-800"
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
            <label for="name" class="mb-1.5 block text-sm font-medium text-slate-700">Name</label>
            <input id="name" v-model="form.name" class="field" autocomplete="name" />
          </div>

          <div>
            <label for="email" class="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="field"
              autocomplete="email"
            />
            <p v-if="form.email && !emailValid" class="mt-1 text-sm text-red-600">
              Please enter a valid email address.
            </p>
          </div>

          <div>
            <label for="message" class="mb-1.5 block text-sm font-medium text-slate-700">
              How can we help?
            </label>
            <textarea id="message" v-model="form.message" rows="5" class="field"></textarea>
          </div>

          <!-- Honeypot: off screen and skipped by keyboard and screen readers, so only bots
               fill it in -->
          <div class="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label for="website">Leave this field empty</label>
            <input
              id="website"
              v-model="form.website"
              name="website"
              type="text"
              tabindex="-1"
              autocomplete="off"
            />
          </div>

          <p
            v-if="status === 'error'"
            class="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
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
        <h2 class="mb-6 text-2xl font-bold">
          What happens <span class="text-gradient">next</span>
        </h2>
        <ol class="space-y-5">
          <li v-for="(step, index) in processSteps" :key="step.title" class="flex gap-4">
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-red font-display text-sm font-bold text-white"
            >
              {{ index + 1 }}
            </span>
            <div>
              <h3 class="font-bold">{{ step.title }}</h3>
              <p class="text-sm text-slate-600">{{ step.text }}</p>
            </div>
          </li>
        </ol>

        <address class="mt-8 space-y-3 border-t border-slate-200 pt-6 text-slate-600 not-italic">
          <p class="font-semibold text-ink">
            {{ company.name }}
            <span class="text-sm font-normal text-slate-500">{{ company.registrationNo }}</span>
          </p>
          <p class="flex items-start gap-3">
            <AppIcon name="pin" class="mt-0.5 shrink-0 text-xl text-brand-red" />
            {{ contact.address }}
          </p>
          <p class="flex items-center gap-3">
            <AppIcon name="building" class="shrink-0 text-xl text-brand-red" />
            Branches: {{ branches.join(', ') }}
          </p>
          <p class="flex items-center gap-3">
            <AppIcon name="phone" class="shrink-0 text-xl text-brand-red" />
            <a :href="`tel:${contact.phoneHref}`" class="transition hover:text-brand-red">
              {{ contact.phone }}
            </a>
          </p>
          <p class="flex items-center gap-3">
            <AppIcon name="printer" class="shrink-0 text-xl text-brand-red" />
            Fax: {{ contact.fax }}
          </p>
          <p class="flex items-center gap-3">
            <AppIcon name="mail" class="shrink-0 text-xl text-brand-red" />
            <a :href="`mailto:${contact.email}`" class="transition hover:text-brand-red">
              {{ contact.email }}
            </a>
          </p>
          <p class="flex items-center gap-3">
            <AppIcon name="globe" class="shrink-0 text-xl text-brand-red" />
            <a :href="`https://${contact.website}`" class="transition hover:text-brand-red">
              {{ contact.website }}
            </a>
          </p>
        </address>
      </div>
    </div>
  </section>
</template>

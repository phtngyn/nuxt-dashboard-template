<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const currentPath = useRequestURL().pathname
const status = computed(() => props.error.status || 500)
const isNotFound = computed(() => status.value === 404)

const content = computed(() => isNotFound.value
  ? {
      title: 'Page not found',
      description: `The page you're looking for doesn't exist or has been moved.`,
    }
  : {
      title: 'Something went wrong',
      description: 'An unexpected error occurred while loading this page. Please try again.',
    })

useHead({
  title: () => `${status.value} — ${content.value.title}`,
})

const goHome = () => clearError({ redirect: '/' })
const tryAgain = () => clearError({ redirect: currentPath })
</script>

<template>
  <UApp>
    <main class="relative grid min-h-screen overflow-hidden bg-default text-highlighted">
      <section class="relative z-10 flex items-center justify-center px-6 py-20">
        <div class="w-full max-w-xl text-center">
          <UBadge variant="outline" class="rounded-full gap-2 mb-7 ring-primary/20">
            <span class="size-1.5 rounded-full bg-warning" />
            Error {{ status }}
          </UBadge>

          <p class="select-none font-mono text-[clamp(7rem,28vw,13rem)] font-semibold leading-[0.72] tracking-[-0.09em] text-highlighted">
            {{ status }}
          </p>

          <div class="mt-12">
            <h1 class="text-2xl font-semibold tracking-tight sm:text-3xl">
              {{ content.title }}
            </h1>
            <p class="mx-auto mt-3 max-w-md text-sm leading-6 text-muted sm:text-base">
              {{ content.description }}
            </p>
          </div>

          <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <UButton
              color="neutral"
              size="lg"
              icon="i-lucide-arrow-left"
              label="Back to dashboard"
              class="justify-center"
              @click="goHome"
            />
            <UButton
              v-if="!isNotFound"
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-lucide-refresh-cw"
              label="Try again"
              class="justify-center"
              @click="tryAgain"
            />
          </div>
        </div>
      </section>
    </main>
  </UApp>
</template>

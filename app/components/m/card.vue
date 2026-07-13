<script setup lang="ts">
const props = withDefaults(defineProps<{
  title?: string
  description?: string
  content?: 'padded' | 'flush'
}>(), {
  content: 'padded',
})

defineSlots<{
  title?: () => unknown
  description?: () => unknown
  actions?: () => unknown
  default?: () => unknown
  footer?: () => unknown
}>()

const inCardGroup = inject('m-card-group', false)
</script>

<template>
  <div
    data-m-card
    class="bg-default"
    :class="inCardGroup ? undefined : 'overflow-hidden rounded-xl border border-default shadow-xs'"
  >
    <header
      v-if="title || $slots.title || description || $slots.description || $slots.actions"
      class="flex flex-col gap-4 border-b border-default p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div v-if="title || $slots.title || description || $slots.description">
        <h2
          v-if="title || $slots.title"
          class="text-sm font-semibold text-highlighted"
        >
          <slot name="title">
            {{ title }}
          </slot>
        </h2>

        <p
          v-if="description || $slots.description"
          class="mt-0.5 text-xs text-muted"
        >
          <slot name="description">
            {{ description }}
          </slot>
        </p>
      </div>

      <slot name="actions" />
    </header>

    <div
      v-if="$slots.default"
      :class="props.content === 'padded' ? 'p-5' : undefined"
    >
      <slot />
    </div>

    <footer
      v-if="$slots.footer"
      class="border-t border-default p-3"
    >
      <slot name="footer" />
    </footer>
  </div>
</template>

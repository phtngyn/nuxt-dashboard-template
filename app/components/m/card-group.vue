<script setup lang="ts">
defineSlots<{
  default?: () => unknown
}>()

provide('m-card-group', true)
</script>

<template>
  <div class="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-default bg-border shadow-xs sm:grid-cols-2 xl:grid-cols-4">
    <slot />
  </div>
</template>

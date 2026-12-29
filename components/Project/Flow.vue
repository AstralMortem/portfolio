<template>
  <ol class="flex flex-wrap items-center gap-x-4 gap-y-3">
    <li v-for="(step, i) in steps" :key="step" class="display flex items-center gap-4 text-3xl font-semibold sm:text-5xl">
      <UIcon v-if="i" name="mdi:arrow-right" class="size-7 shrink-0 text-muted sm:size-9"/>{{ step }}
    </li>
  </ol>
</template>

<script lang="ts" setup>
defineProps<{ steps: string[] }>()
</script>

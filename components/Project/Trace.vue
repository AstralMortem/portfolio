<template>
  <ol class="w-full space-y-3 font-mono text-xs sm:text-sm">
    <li v-for="(step, i) in steps" :key="step" class="grid grid-cols-[9.5rem_1fr] items-center gap-3 sm:grid-cols-[12rem_1fr]">
      <span class="text-toned">{{ step }}</span>
      <span class="block rounded-sm bg-accented/50" aria-hidden="true">
        <span class="trace-bar block h-3 rounded-sm bg-primary" :style="{ '--i': i, '--n': steps.length }"/>
      </span>
    </li>
  </ol>
</template>

<script lang="ts" setup>
defineProps<{ steps: string[] }>()
</script>

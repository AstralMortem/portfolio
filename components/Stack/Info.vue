<template>
  <UButton
    :label="stack.title" :leading-icon="stack.icon" :to="stack.link || undefined" target="_blank"
    variant="outline" color="neutral" size="sm"/>
</template>

<script lang="ts" setup>
import type { Stack } from '~/types';

defineProps<{ stack: Stack }>()
</script>

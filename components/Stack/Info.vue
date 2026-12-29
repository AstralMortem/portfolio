<template>
  <UButton
    :label="stack.title" :leading-icon="stack.icon" :to="stack.link || undefined" :target="stack.link ? '_blank' : undefined" :as="stack.link ? undefined : 'span'"
    variant="outline" color="neutral" size="sm"/>
</template>

<script lang="ts" setup>
import type { Stack } from '~/types';

defineProps<{ stack: Stack }>()
</script>

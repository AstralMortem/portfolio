<template>
  <p class="fill-text">
    <template v-for="(word, i) in words" :key="i"><span :style="{ '--i': i, '--n': words.length }">{{ word }}</span>{{ ' ' }}</template>
  </p>
</template>

<script setup lang="ts">
const props = defineProps<{ text: string }>()
const words = computed(() => props.text.split(' '))
</script>

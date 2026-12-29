<template>
  <section :id="id" class="py-16 md:py-24" :class="{ 'bg-muted': isDarker }">
    <UContainer>
      <div v-if="title" class="reveal mb-10 max-w-2xl">
        <h2 class="text-3xl font-bold text-highlighted md:text-5xl">{{ title }}</h2>
        <p v-if="lead" class="mt-4 text-lg text-muted">{{ lead }}</p>
      </div>
      <slot/>
    </UContainer>
  </section>
</template>

<script lang="ts" setup>
defineProps<{ id: string, title?: string, lead?: string, isDarker?: boolean }>()
</script>

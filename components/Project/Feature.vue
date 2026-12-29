<template>
  <NuxtLink
    :to="localePath(project.path)"
    class="reveal group grid overflow-hidden rounded-2xl border border-default bg-default transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary lg:grid-cols-2">
    <div class="relative flex min-h-64 items-center overflow-hidden bg-elevated" :class="{ 'p-6 sm:p-10': !project.preview, 'lg:order-2': flip }">
      <NuxtImg v-if="project.preview" :src="project.preview" :alt="$t('work.preview', { title: project.title })" width="1200" format="webp" loading="lazy" class="shot-pan absolute inset-0 h-full w-full object-cover object-left-top"/>
      <ProjectTrace v-else-if="project.flow" :steps="project.flow" class="trace-scroll"/>
    </div>
    <div class="flex flex-col p-6 sm:p-10">
      <p class="text-sm text-muted">{{ project.category }}</p>
      <h3 class="mt-1 text-2xl font-bold text-highlighted group-hover:text-primary sm:text-3xl">{{ project.title }}</h3>
      <p class="mt-3 text-toned">{{ project.description }}</p>
      <p v-if="project.result" class="mt-5 border-l-2 border-primary pl-4 text-lg font-medium text-highlighted">{{ project.result }}</p>
      <p class="mt-auto flex items-center gap-1.5 pt-8 font-medium text-primary">
        {{ $t('work.read') }}
        <UIcon name="mdi:arrow-right" class="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"/>
      </p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

const localePath = useLocalePath()
defineProps<{ project: ProjectsCollectionItem, flip?: boolean }>()
</script>

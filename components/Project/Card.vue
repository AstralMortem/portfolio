<template>
  <NuxtLink
    :to="project.path"
    class="group flex flex-col overflow-hidden rounded-xl border border-default bg-default transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary">
    <div v-if="project.kind === 'client'" class="flex h-60 items-center overflow-hidden border-b border-default bg-elevated/50" :class="{ 'px-6': !project.preview }">
      <NuxtImg v-if="project.preview" :src="project.preview" alt="" width="800" format="webp" loading="lazy" class="h-full w-full object-cover object-top"/>
      <ProjectTrace v-else-if="project.flow" :steps="project.flow"/>
    </div>
    <div class="flex grow flex-col p-6">
      <p class="text-sm text-muted">{{ project.category }}</p>
      <h3 class="mt-1 text-xl font-semibold text-highlighted group-hover:text-primary">{{ project.title }}</h3>
      <p class="mt-2 text-toned">{{ project.description }}</p>
      <p class="mt-auto pt-5 font-mono text-xs text-muted">{{ stackTitles }}</p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

const props = defineProps<{ project: ProjectsCollectionItem }>()

const {findStack} = useStack()
const stackTitles = computed(() => props.project.stack.slice(0, 4).map(s => findStack(s)?.title ?? s).join(' / '))
</script>

<template>
  <NuxtLink
    :to="localePath(project.path)"
    class="reveal group flex flex-col overflow-hidden rounded-2xl border border-default bg-default transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary">
    <div class="flex h-52 items-center overflow-hidden border-b border-default bg-elevated" :class="{ 'px-6': !project.preview }">
      <NuxtImg
        v-if="project.preview" :src="project.preview" :alt="$t('work.preview', { title: project.title })" width="800" loading="lazy"
        :format="project.preview.endsWith('.svg') ? undefined : 'webp'"
        class="h-full w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        :class="project.preview.endsWith('.svg') ? 'bg-white object-contain p-10' : 'object-cover object-left-top'"/>
      <ProjectTrace v-else-if="project.flow" :steps="project.flow" class="trace-scroll"/>
    </div>
    <div class="flex grow flex-col p-6">
      <p class="text-sm text-muted">{{ project.category }}</p>
      <h3 class="mt-1 text-xl font-semibold text-highlighted group-hover:text-primary">{{ project.title }}</h3>
      <p class="mt-2 text-toned">{{ project.description }}</p>
      <p v-if="project.result" class="mt-4 font-medium text-highlighted">{{ project.result }}</p>
      <p class="mt-auto pt-5 font-mono text-xs text-muted">{{ stackTitles }}</p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

const props = defineProps<{ project: ProjectsCollectionItem }>()

const localePath = useLocalePath()
const {findStack} = useStack()
const stackTitles = computed(() => props.project.stack.slice(0, 4).map(s => findStack(s)?.title ?? s).join(' / '))
</script>

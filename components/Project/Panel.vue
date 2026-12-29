<template>
  <article class="panel field relative overflow-hidden" :style="fieldStyle(project)">
    <UContainer class="grid gap-8 py-14 lg:h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:pb-0 lg:pt-20">
      <div class="flex flex-col lg:pb-14">
        <NuxtLink :to="localePath(project.path)" class="group block" @click="active = project.path">
          <h3 class="text-6xl sm:text-8xl xl:text-9xl" :style="titleStyle(project.path)">{{ project.title }}</h3>
        </NuxtLink>
        <p class="mt-6 max-w-md text-xl leading-snug">{{ project.description }}</p>
        <p v-if="project.result" class="mt-6 max-w-md text-xl font-bold leading-snug lg:mt-auto">{{ project.result }}</p>
        <NuxtLink :to="localePath(project.path)" class="btn mt-8 self-start" :aria-label="`${$t('work.read')}: ${project.title}`" @click="active = project.path">{{ $t('work.read') }}</NuxtLink>
      </div>

      <DemoMatch v-if="project.demo === 'match'" class="lg:self-center"/>
      <div v-else-if="project.designScreens" class="grid grid-cols-3 items-start gap-3 sm:gap-6">
        <NuxtImg
          v-for="(image, i) in project.gallery?.slice(0, 3)" :key="image" :src="image" alt="" width="640" format="webp" loading="lazy"
          class="drift w-full" :style="{ '--drift': `${[3, 8, 5][i]}rem`, 'marginTop': `${[4, 0, 7][i]}rem` }"/>
      </div>
      <div v-else class="wipe relative lg:-mr-40 lg:h-full">
        <NuxtImg :src="project.preview" :alt="$t('work.preview', { title: project.title })" width="1600" format="webp" loading="lazy" class="drift aspect-[16/10] w-full object-cover object-left-top lg:aspect-auto lg:h-[calc(100%+6rem)]" style="--drift: 2rem"/>
      </div>
    </UContainer>
  </article>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

defineProps<{ project: ProjectsCollectionItem }>()
const localePath = useLocalePath()
const { active, titleStyle } = useActiveProject()
</script>

<style scoped>
/* Each project slides over the one before it, when the screen is big enough to show it whole. */
@media (min-width: 64rem) and (min-height: 44rem) {
  .panel { position: sticky; top: 0; height: 100svh; }
}
</style>

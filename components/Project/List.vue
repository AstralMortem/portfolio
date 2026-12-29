<template>
  <div @pointermove="follow" @pointerleave="hovered = undefined">
    <ul>
      <li v-for="project in projects" :key="project.path" class="border-t-2 border-[var(--ui-text-highlighted)] last:border-b-2">
        <NuxtLink
          :to="localePath(project.path)" class="row relative grid items-baseline gap-x-8 gap-y-2 overflow-hidden py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)_7rem]"
          :style="fieldStyle(project)" @click="active = project.path" @pointerenter="enter($event, project)" @focus="hovered = undefined">
          <h3 class="break-words text-5xl transition-transform duration-500 ease-heavy sm:text-7xl" :style="titleStyle(project.path)">{{ project.title }}</h3>
          <p class="leading-snug">{{ project.description }}</p>
          <p class="text-base lg:text-right">{{ $t(`work.${project.kind}`) }}</p>
          <NuxtImg v-if="cover(project)" :src="cover(project)" alt="" width="800" format="webp" loading="lazy" class="mt-3 aspect-video w-full object-cover object-left-top lg:hidden"/>
        </NuxtLink>
      </li>
    </ul>

    <div ref="float" class="pointer-events-none fixed left-0 top-0 z-30 hidden w-[22rem] lg:block" aria-hidden="true">
      <Transition name="peek">
        <NuxtImg v-if="hovered" :key="hovered" :src="hovered" alt="" width="800" format="webp" class="aspect-video w-full object-cover object-left-top"/>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

defineProps<{ projects: ProjectsCollectionItem[] }>()
const localePath = useLocalePath()
const { active, titleStyle } = useActiveProject()

// Projects without a gallery only have a logo, which says nothing as a screenshot.
const cover = (project: ProjectsCollectionItem) => project.gallery && (project.preview?.endsWith('.svg') ? project.gallery[0] : project.preview)
const float = ref<HTMLElement>()
const hovered = ref<string>()
const enter = (event: PointerEvent, project: ProjectsCollectionItem) => {
  hovered.value = event.pointerType === 'mouse' ? cover(project) : undefined
}
// The preview stays between the title and the description, and leans towards the pointer.
const follow = (event: PointerEvent) => {
  if (!float.value) return
  const x = innerWidth * 0.55 - 352 + (event.clientX - innerWidth / 2) * 0.05
  const y = event.clientY - (event.clientY / innerHeight) * 200
  float.value.style.transform = `translate(${x}px, ${y}px)`
}
</script>

<style scoped>
.row::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--field);
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform .5s var(--ease-heavy);
}
.row { isolation: isolate; transition: color .3s; }
@media (hover: hover) {
  .row:hover::before { transform: none; }
  .row:hover { color: var(--ink); --ui-text-highlighted: var(--ink); }
  .row:hover h3 { transform: translateX(1.5rem); }
}
.row:focus-visible::before { transform: none; }
.row:focus-visible { color: var(--ink); }
.peek-enter-active { transition: clip-path .5s var(--ease-heavy); }
.peek-leave-active { position: absolute; top: 0; transition: opacity .2s; }
.peek-enter-from { clip-path: inset(50% 0); }
.peek-enter-to { clip-path: inset(0); }
.peek-leave-to { opacity: 0; }
</style>

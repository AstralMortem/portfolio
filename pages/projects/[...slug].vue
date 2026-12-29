<script setup lang="ts">
const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const { public: { siteUrl } } = useRuntimeConfig()
const { data: projects } = await useProjects()
const path = `/projects/${[route.params.slug].flat().filter(Boolean).join('/')}` // static hosts redirect to a trailing slash
const index = computed(() => projects.value?.findIndex(p => p.path === path) ?? -1)
const project = computed(() => projects.value?.[index.value])
const next = computed(() => projects.value?.[(index.value + 1) % projects.value.length])

if (!project.value) {
  throw createError({ statusCode: 404, message: t('project.missing'), fatal: true })
}

const { findStack } = useStack()
const stackNames = computed(() => project.value?.stack.map(name => findStack(name)?.title ?? name).join(', '))
const { active, titleStyle } = useActiveProject()
active.value = path

const title = `${project.value.title} | ${t('name')}`
const cover = project.value.gallery && (project.value.preview?.endsWith('.svg') ? project.value.gallery[0] : project.value.preview)
useSeoMeta({
  title,
  description: project.value.description,
  ogTitle: title,
  ogDescription: project.value.description,
  ogImage: siteUrl + (cover ?? '/images/og.png'),
  ogType: 'article',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <article v-if="project">
    <header class="field -mt-16 pt-16" :style="fieldStyle(project)">
      <UContainer class="pb-14 pt-10 md:pb-20" :class="{ 'md:pb-64': cover && !project.demo }">
        <NuxtLink :to="`${localePath('/')}#projects`" class="link">{{ $t('project.all') }}</NuxtLink>
        <h1 class="case-title mt-10 break-words" :style="titleStyle(path)">{{ project.title }}</h1>
        <div class="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <p class="max-w-2xl text-2xl leading-snug sm:text-3xl lg:col-span-7">{{ project.description }}</p>
          <dl class="grid grid-cols-[auto_1fr] content-start gap-x-6 gap-y-2 lg:col-span-4 lg:col-start-9">
            <template v-if="project.role"><dt>{{ $t('project.role') }}</dt><dd class="font-bold">{{ project.role }}</dd></template>
            <dt>{{ $t('project.timeline') }}</dt><dd class="font-bold">{{ project.timeline }}</dd>
          </dl>
        </div>
        <div v-if="project.repoUrl || project.docUrl" class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a v-if="project.repoUrl" :href="project.repoUrl" target="_blank" class="btn">{{ $t('project.code') }}</a>
          <a v-if="project.docUrl" :href="project.docUrl" target="_blank" class="link font-bold">{{ $t('project.docs') }}</a>
        </div>
        <DemoMatch v-if="project.demo === 'match'" class="mt-14"/>
        <div v-else-if="project.designScreens" class="-mb-14 mt-14 grid h-[60vw] max-h-[34rem] grid-cols-3 gap-3 overflow-hidden sm:gap-8 md:-mb-20 lg:grid-cols-4">
          <NuxtImg
            v-for="(image, i) in project.gallery?.slice(0, 4)" :key="image" :src="image" alt="" width="640" format="webp"
            class="w-full" :class="{ 'hidden lg:block': i === 3 }" :style="{ marginTop: `${[2, 0, 5, 1][i]}rem` }"/>
        </div>
      </UContainer>
    </header>

    <UContainer>
      <NuxtImg
        v-if="cover && !project.demo" :src="cover" :alt="$t('work.preview', { title: project.title })" width="1800" format="webp"
        class="mt-10 w-full md:-mt-48"/>

      <p v-if="project.result" class="display mt-16 max-w-5xl text-5xl leading-[.95] text-highlighted sm:text-7xl md:mt-24">{{ project.result }}</p>
      <ProjectFlow v-if="project.flow" :steps="project.flow" class="mt-14 border-y-2 border-[var(--ui-text-highlighted)] py-8"/>

      <div class="grid grid-cols-[minmax(0,1fr)] gap-12 py-16 md:py-24 lg:grid-cols-12">
        <aside class="lg:col-span-3">
          <h2 class="text-3xl">{{ $t('project.stack') }}</h2>
          <p class="mt-3">{{ stackNames }}</p>
        </aside>
        <ContentRenderer :value="project" class="case-text prose prose-xl max-w-none dark:prose-invert lg:col-span-8 lg:col-start-5"/>
      </div>
    </UContainer>

    <DemoLoad v-if="project.demo === 'load'"/>

    <UContainer v-if="project.gallery?.length" class="py-16 md:py-24">
      <TextRise :text="$t('project.screens')" class="text-6xl sm:text-8xl"/>
      <p v-if="project.demoData" class="mt-3">{{ $t('project.demoData') }}</p>
      <p v-if="project.designScreens" class="mt-3">{{ $t('project.designScreens') }}</p>
      <div class="mt-10 grid gap-4 sm:gap-8" :class="project.designScreens ? 'grid-cols-2 sm:grid-cols-3' : 'lg:grid-cols-2'">
        <a v-for="(image, i) in project.gallery" :key="image" :href="image" target="_blank" class="wipe block">
          <NuxtImg :src="image" :alt="$t('project.screen', { title: project.title, n: i + 1 })" width="1200" format="webp" loading="lazy" class="w-full object-cover object-left-top" :class="project.designScreens ? 'aspect-[426/923]' : 'aspect-[16/10]'"/>
        </a>
      </div>
    </UContainer>

    <NuxtLink v-if="next" :to="localePath(next.path)" class="next field block" :style="fieldStyle(next)" @click="active = next.path">
      <UContainer class="py-20 md:py-32">
        <p class="text-xl">{{ $t('project.next') }}</p>
        <h2 class="case-title mt-4 break-words" :style="titleStyle(next.path)">{{ next.title }}</h2>
      </UContainer>
    </NuxtLink>

    <UContainer class="flex flex-wrap items-center justify-between gap-8 py-16">
      <h2 class="text-5xl sm:text-6xl">{{ $t('project.cta') }}</h2>
      <NuxtLink :to="`${localePath('/')}#contact`" class="btn">{{ $t('project.contact') }}</NuxtLink>
    </UContainer>
  </article>
</template>

<style scoped>
.case-title { font-size: clamp(3.5rem, 13vw, 13rem); line-height: .82; }
.next .case-title { transition: font-weight .6s, translate .6s var(--ease-heavy); }
@media (hover: hover) { .next:hover .case-title { font-weight: 1000; translate: 2rem 0; } }
.case-text :deep(h2) { font-size: 3rem; font-weight: 800; }
.case-text :deep(h2 a) { color: inherit; font-weight: inherit; text-decoration: none; }
</style>

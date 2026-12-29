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

const {findStack} = useStack()
const computedStack = computed(() => (project.value?.stack ?? []).map(findStack).filter(s => !!s))

const title = `${project.value.title} | ${t('name')}`
const cover = project.value.preview?.endsWith('.svg') ? undefined : project.value.preview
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
    <UContainer class="py-10 md:py-16">
      <NuxtLink :to="`${localePath('/')}#projects`" class="text-sm text-muted hover:text-primary">← {{ $t('project.all') }}</NuxtLink>
      <p class="mt-8 text-muted">{{ project.category }}</p>
      <h1 class="mt-1 break-words text-4xl font-bold text-highlighted md:text-6xl">{{ project.title }}</h1>
      <p class="mt-4 max-w-2xl text-lg text-toned">{{ project.description }}</p>
      <p v-if="project.result" class="mt-6 max-w-2xl border-l-2 border-primary pl-4 text-xl font-medium text-highlighted">{{ project.result }}</p>

      <DemoMatch v-if="project.demo === 'match'" class="mt-10 max-w-3xl"/>
      <NuxtImg
        v-else-if="project.preview" :src="project.preview" :alt="$t('work.preview', { title: project.title })" width="1400"
        :format="project.preview.endsWith('.svg') ? undefined : 'webp'"
        class="mt-10 max-h-[36rem] w-full rounded-2xl border border-default object-left-top"
        :class="project.gallery ? 'object-cover' : 'bg-white object-contain p-8'"/>
      <div v-if="project.flow" class="mt-10 rounded-2xl border border-default bg-elevated/50 p-6 sm:p-8">
        <ProjectTrace :steps="project.flow"/>
      </div>
      <section v-if="project.demo === 'load'" class="mt-16">
        <h2 class="text-3xl font-bold text-highlighted">{{ $t('load.heading') }}</h2>
        <p class="mb-8 mt-3 max-w-2xl text-lg text-muted">{{ $t('load.lead') }}</p>
        <DemoLoad/>
      </section>

      <div class="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <ContentRenderer :value="project" class="prose max-w-none dark:prose-invert prose-headings:font-display prose-a:text-primary prose-h2:[&_a]:text-inherit prose-h2:[&_a]:no-underline prose-h3:[&_a]:text-inherit prose-h3:[&_a]:no-underline"/>

        <aside class="space-y-8">
          <div v-if="project.repoUrl || project.docUrl" class="flex flex-col items-start gap-2">
            <UButton v-if="project.repoUrl" :to="project.repoUrl" target="_blank" icon="mdi:github" :label="$t('project.code')"/>
            <UButton v-if="project.docUrl" :to="project.docUrl" target="_blank" icon="heroicons:book-open" :label="$t('project.docs')" variant="outline" color="neutral"/>
          </div>
          <div v-if="project.role">
            <h2 class="font-semibold text-highlighted">{{ $t('project.role') }}</h2>
            <p class="mt-1 text-toned">{{ project.role }}</p>
          </div>
          <div>
            <h2 class="font-semibold text-highlighted">{{ $t('project.timeline') }}</h2>
            <p class="mt-1 text-toned">{{ project.timeline }}</p>
          </div>
          <div>
            <h2 class="mb-2 font-semibold text-highlighted">{{ $t('project.stack') }}</h2>
            <div class="flex flex-wrap gap-2">
              <StackInfo v-for="stack in computedStack" :key="stack.title" :stack="stack"/>
            </div>
          </div>
        </aside>
      </div>

      <section v-if="project.gallery?.length" class="mt-16">
        <h2 class="text-2xl font-bold text-highlighted">{{ $t('project.screens') }}</h2>
        <p v-if="project.demoData" class="mt-1 text-muted">{{ $t('project.demoData') }}</p>
        <p v-if="project.designScreens" class="mt-1 text-muted">{{ $t('project.designScreens') }}</p>
        <div class="mt-6 grid gap-4" :class="project.designScreens ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6' : 'sm:grid-cols-2'">
          <a v-for="(image, i) in project.gallery" :key="image" :href="image" target="_blank" class="reveal overflow-hidden rounded-xl border border-default hover:border-primary">
            <NuxtImg :src="image" :alt="$t('project.screen', { title: project.title, n: i + 1 })" width="900" format="webp" loading="lazy" class="w-full object-cover object-left-top" :class="project.designScreens ? 'aspect-[426/923]' : 'aspect-video'"/>
          </a>
        </div>
      </section>

      <div class="mt-16 grid gap-6 md:grid-cols-2">
        <NuxtLink v-if="next" :to="localePath(next.path)" class="group rounded-2xl border border-default p-8 transition-colors hover:border-primary">
          <p class="text-muted">{{ $t('project.next') }}</p>
          <p class="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-highlighted group-hover:text-primary">
            {{ next.title }} <UIcon name="mdi:arrow-right" class="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"/>
          </p>
          <p class="mt-2 text-toned">{{ next.description }}</p>
        </NuxtLink>
        <section class="flex flex-col items-start justify-between gap-6 rounded-2xl bg-elevated p-8">
          <h2 class="text-2xl font-bold text-highlighted">{{ $t('project.cta') }}</h2>
          <UButton :to="`${localePath('/')}#contact`" :label="$t('project.contact')" size="xl"/>
        </section>
      </div>
    </UContainer>
  </article>
</template>

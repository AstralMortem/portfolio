<script setup lang="ts">
const route = useRoute()
const path = route.path.replace(/\/$/, '') // static hosts redirect to a trailing slash
const { data: project } = await useAsyncData(path, () => {
  return queryCollection('projects').path(path).first()
})

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const {findStack} = useStack()
const computedStack = computed(() => (project.value?.stack ?? []).map(findStack).filter(s => !!s))

const title = `${project.value.title} | Vladyslav Chaliuk`
useSeoMeta({
  title,
  description: project.value.description,
  ogTitle: title,
  ogDescription: project.value.description
})
</script>

<template>
  <article v-if="project">
    <UContainer class="py-10 md:py-16">
      <NuxtLink to="/#projects" class="text-sm text-muted hover:text-primary">← All projects</NuxtLink>
      <p class="mt-8 text-muted">{{ project.category }}</p>
      <h1 class="mt-1 break-words text-4xl font-bold text-highlighted md:text-5xl">{{ project.title }}</h1>
      <p class="mt-4 max-w-2xl text-lg text-toned">{{ project.description }}</p>

      <div v-if="project.flow" class="mt-10 rounded-xl border border-default bg-elevated/50 p-6 sm:p-8">
        <ProjectTrace :steps="project.flow"/>
      </div>
      <NuxtImg
        v-else-if="project.preview" :src="project.preview" :alt="`${project.title} preview`" width="1400"
        :format="project.preview.endsWith('.svg') ? undefined : 'webp'"
        class="mt-10 max-h-[32rem] w-full rounded-xl border border-default object-top"
        :class="project.gallery ? 'object-cover' : 'bg-white object-contain p-8'"/>

      <div class="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <ContentRenderer :value="project" class="prose max-w-none dark:prose-invert prose-headings:font-display prose-a:text-primary prose-h2:[&_a]:text-inherit prose-h2:[&_a]:no-underline prose-h3:[&_a]:text-inherit prose-h3:[&_a]:no-underline"/>

        <aside class="space-y-8">
          <div v-if="project.repoUrl || project.docUrl" class="flex flex-col items-start gap-2">
            <UButton v-if="project.repoUrl" :to="project.repoUrl" target="_blank" icon="mdi:github" label="Source code"/>
            <UButton v-if="project.docUrl" :to="project.docUrl" target="_blank" icon="heroicons:book-open" label="Documentation" variant="outline" color="neutral"/>
          </div>
          <div v-if="project.role">
            <h2 class="font-semibold text-highlighted">My role</h2>
            <p class="mt-1 text-toned">{{ project.role }}</p>
          </div>
          <div>
            <h2 class="font-semibold text-highlighted">Timeline</h2>
            <p class="mt-1 text-toned">{{ project.timeline }}</p>
          </div>
          <div>
            <h2 class="mb-2 font-semibold text-highlighted">Built with</h2>
            <div class="flex flex-wrap gap-2">
              <StackInfo v-for="stack in computedStack" :key="stack.title" :stack="stack"/>
            </div>
          </div>
        </aside>
      </div>

      <section v-if="project.gallery?.length" class="mt-16">
        <h2 class="mb-6 text-2xl font-bold text-highlighted">Screenshots</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <a v-for="(image, i) in project.gallery" :key="image" :href="image" target="_blank" class="overflow-hidden rounded-xl border border-default hover:border-primary">
            <NuxtImg :src="image" :alt="`${project.title} screenshot ${i + 1}`" width="900" format="webp" loading="lazy" class="aspect-video w-full object-cover object-top"/>
          </a>
        </div>
      </section>

      <section class="mt-16 flex flex-col items-start justify-between gap-6 rounded-xl bg-elevated p-8 sm:flex-row sm:items-center">
        <h2 class="text-2xl font-bold text-highlighted">Need something similar?</h2>
        <UButton to="/#contact" label="Discuss your project" size="xl"/>
      </section>
    </UContainer>
  </article>
</template>

<template>
  <div>
    <section class="overflow-hidden border-b border-default">
      <UContainer class="grid items-center gap-12 py-12 md:py-20 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p class="rise inline-flex items-center gap-3 text-sm font-medium text-toned">
            <span class="pulse-dot size-2 rounded-full bg-success" aria-hidden="true"/>{{ $t('hero.badge') }}
          </p>
          <h1 class="rise mt-5 text-4xl font-bold leading-[1.1] text-highlighted sm:text-5xl xl:text-6xl" style="--i: 1">{{ $t('hero.title') }}</h1>
          <p class="rise mt-6 max-w-xl text-lg text-toned" style="--i: 2">{{ $t('hero.lead') }}</p>
          <div class="rise mt-8 flex flex-wrap gap-3" style="--i: 3">
            <UButton to="/cv.pdf" external target="_blank" :label="$t('hero.cv')" icon="mdi:download" size="xl"/>
            <UButton :to="`${localePath('/')}#projects`" :label="$t('hero.work')" variant="outline" color="neutral" size="xl"/>
          </div>
        </div>
        <DemoMatch class="rise" style="--i: 4">
          <NuxtLink :to="localePath('/projects/document-processing')" class="font-medium text-primary hover:underline">{{ $t('match.link') }}</NuxtLink>
        </DemoMatch>
      </UContainer>
    </section>

    <UContainer class="py-12 md:py-16">
      <ul class="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="fact in list('facts')" :key="fact.value" class="reveal">
          <p class="font-display text-3xl font-bold tracking-tight text-primary">{{ fact.value }}</p>
          <p class="mt-1 text-toned">{{ fact.text }}</p>
        </li>
      </ul>
    </UContainer>

    <UISection id="load" :title="$t('load.heading')" :lead="$t('load.lead')" is-darker>
      <DemoLoad/>
    </UISection>

    <UISection id="projects" :title="$t('work.client')" :lead="$t('work.clientLead')">
      <div class="grid gap-8">
        <ProjectFeature v-for="(project, i) in byKind('client')" :key="project.path" :project="project" :flip="i % 2 === 1"/>
      </div>
    </UISection>

    <UISection id="products" :title="$t('work.product')" :lead="$t('work.productLead')" is-darker>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        <ProjectCard v-for="(project, i) in byKind('product')" :key="project.path" :project="project" :class="i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'"/>
      </div>
    </UISection>

    <UISection id="open-source" :title="$t('work.opensource')" :lead="$t('work.opensourceLead')">
      <ul class="border-t border-default">
        <li v-for="project in byKind('opensource')" :key="project.path" class="reveal border-b border-default">
          <NuxtLink :to="localePath(project.path)" class="group grid items-center gap-x-8 gap-y-1 py-6 md:grid-cols-[16rem_1fr_auto]">
            <h3 class="break-words text-xl font-semibold text-highlighted group-hover:text-primary">{{ project.title }}</h3>
            <p class="text-toned">{{ project.description }} <span v-if="project.result" class="font-medium text-highlighted">{{ project.result }}</span></p>
            <span class="hidden md:block"><UIcon name="mdi:arrow-right" size="1.5rem" class="text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none"/></span>
          </NuxtLink>
        </li>
      </ul>
      <p class="mt-6 text-muted">
        {{ $t('work.pypi') }}
        <template v-for="(name, i) in ['sqlalchemy-repository', 'pyside6-settings', 'i2psam']" :key="name">
          <span v-if="i">, </span><a :href="`https://pypi.org/project/${name}/`" target="_blank" class="text-primary hover:underline">{{ name }}</a>
        </template>
      </p>
      <UButton to="https://github.com/AstralMortem?tab=repositories" target="_blank" :label="$t('work.github')" icon="mdi:github" variant="link" class="mt-3 px-0"/>
    </UISection>

    <UISection id="experience" :title="$t('experience.title')" is-darker>
      <ol class="relative ml-1.5">
        <span class="line-draw absolute bottom-0 left-0 top-2 w-0.5 bg-primary/40" aria-hidden="true"/>
        <li v-for="job in list('experience.jobs')" :key="job.period" class="reveal relative grid gap-2 pb-12 pl-8 last:pb-0 md:grid-cols-[14rem_1fr] md:gap-8">
          <span class="absolute -left-[5px] top-2 size-3 rounded-full bg-primary" aria-hidden="true"/>
          <p class="text-muted">{{ job.period }}</p>
          <div>
            <h3 class="text-xl font-semibold text-highlighted">{{ job.role }}, {{ job.company }}</h3>
            <ul class="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-toned marker:text-primary">
              <li v-for="point in job.points" :key="point">{{ point }}</li>
            </ul>
          </div>
        </li>
      </ol>
    </UISection>

    <UISection id="skills" :title="$t('skills.title')">
      <StackCategoryCard :title="$t('skills.ai')" category="ai"/>
      <StackCategoryCard :title="$t('skills.backend')" category="backend"/>
      <StackCategoryCard :title="$t('skills.database')" category="database"/>
      <StackCategoryCard :title="$t('skills.cloud')" category="ci/cd"/>
      <StackCategoryCard :title="$t('skills.observability')" category="observability"/>
      <StackCategoryCard :title="$t('skills.frontend')" category="frontend"/>
    </UISection>

    <UISection id="services" :title="$t('services.title')" :lead="$t('services.lead')" is-darker>
      <div class="grid gap-x-12 gap-y-10 md:grid-cols-2">
        <div v-for="service in list('services.items')" :key="service.title" class="reveal flex gap-4">
          <UIcon :name="service.icon" size="1.75rem" class="shrink-0 text-primary"/>
          <div>
            <h3 class="text-xl font-semibold text-highlighted">{{ service.title }}</h3>
            <p class="mt-2 text-toned">{{ service.text }}</p>
          </div>
        </div>
      </div>
    </UISection>

    <UISection id="about">
      <div class="grid items-center gap-10 md:grid-cols-[20rem_1fr] lg:gap-16">
        <NuxtImg src="/images/profile.jpg" :alt="$t('about.photo')" width="800" format="webp" loading="lazy" class="reveal aspect-[4/5] w-full max-w-80 rounded-2xl object-cover object-bottom"/>
        <div class="reveal max-w-2xl">
          <h2 class="text-3xl font-bold text-highlighted md:text-5xl">{{ $t('about.title') }}</h2>
          <p v-for="text in list('about.text')" :key="text" class="mt-5 text-lg text-toned">{{ text }}</p>
          <dl class="mt-8 grid gap-x-8 gap-y-5 border-t border-default pt-6 sm:grid-cols-2">
            <div v-for="fact in list('about.facts')" :key="fact.name">
              <dt class="text-sm text-muted">{{ fact.name }}</dt>
              <dd class="mt-0.5 font-medium text-highlighted">{{ fact.value }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </UISection>

    <UISection id="contact" :title="$t('contact.title')" :lead="$t('contact.lead')" is-darker>
      <div class="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <NavContactForm/>
        <div>
          <h3 class="text-xl font-semibold text-highlighted">{{ $t('contact.email') }}</h3>
          <UICopyEmail class="mt-2"/>
          <UButton to="/cv.pdf" external target="_blank" :label="$t('hero.cv')" icon="mdi:download" variant="outline" color="neutral" size="lg" class="mt-4"/>
          <NavFooterLinks class="mt-4"/>
        </div>
      </div>
    </UISection>
  </div>
</template>

<script lang="ts" setup>
const { t, tm, rt } = useI18n()
const localePath = useLocalePath()
const { public: { siteUrl } } = useRuntimeConfig()
const { data: projects } = await useProjects()
const byKind = (kind: string) => projects.value?.filter(p => p.kind === kind)

// Lists in the language files come back compiled; this turns them into plain text.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const plain = (value: any): any => {
  if (Array.isArray(value)) return value.map(plain)
  if (typeof value === 'object' && !('type' in value) && !('loc' in value)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, plain(v)]))
  return rt(value)
}
const list = (key: string) => plain(tm(key))

useSeoMeta({
  title: t('seo.title'),
  description: t('seo.description'),
  ogTitle: t('seo.title'),
  ogDescription: t('seo.description'),
  ogImage: `${siteUrl}/images/og.png`,
  ogType: 'profile',
  twitterCard: 'summary_large_image'
})
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Vladyslav Chaliuk',
      alternateName: 'Владислав Чалюк',
      jobTitle: 'Python Backend Engineer',
      url: siteUrl,
      image: `${siteUrl}/images/profile.jpg`,
      address: { '@type': 'PostalAddress', addressLocality: 'Kyiv', addressCountry: 'UA' },
      alumniOf: 'National University of Life and Environmental Sciences of Ukraine',
      knowsLanguage: ['uk', 'en', 'ru'],
      knowsAbout: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'LLM integration', 'RAG', 'AWS'],
      sameAs: ['https://github.com/AstralMortem', 'https://www.linkedin.com/in/vladyslav-chaliuk/']
    })
  }]
})
</script>

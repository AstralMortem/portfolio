<template>
  <div>
    <section>
      <UContainer class="grid gap-8 pb-14 pt-4 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:pb-8">
        <TextWeight :lines="list('hero.lines')" class="lg:col-span-8"/>
        <NuxtImg src="/images/profile.jpg" :alt="$t('about.photo')" width="1000" format="webp" class="photo aspect-[4/5] w-full object-cover object-[32%_100%] sm:max-w-md lg:col-span-4 lg:row-span-2 lg:aspect-auto lg:h-full lg:max-h-[56rem] lg:max-w-none"/>
        <div class="grid items-end gap-x-10 gap-y-6 lg:col-span-8 lg:grid-cols-[1.5fr_1fr]">
          <p class="max-w-xl text-2xl leading-snug text-highlighted">{{ $t('hero.lead') }}</p>
          <div>
            <p class="font-bold text-highlighted">{{ $t('hero.badge') }}</p>
            <div class="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="/cv.pdf" target="_blank" class="btn">{{ $t('hero.cv') }}</a>
              <NuxtLink :to="`${localePath('/')}#projects`" class="link font-bold">{{ $t('hero.work') }}</NuxtLink>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <DemoLoad id="load"/>

    <section id="projects" class="scroll-mt-0">
      <ProjectPanel v-for="project in clientWork" :key="project.path" :project="project"/>
    </section>

    <section id="more" class="relative bg-default py-20 md:py-32">
      <UContainer>
        <TextRise :text="$t('work.more')" class="text-7xl sm:text-9xl"/>
        <p class="mb-12 mt-4 max-w-xl text-xl">{{ $t('work.moreLead') }}</p>
        <ProjectList :projects="otherWork"/>
        <p class="mt-8">
          {{ $t('work.pypi') }}
          <template v-for="(name, i) in ['sqlalchemy-repository', 'pyside6-settings', 'i2psam']" :key="name">
            <span v-if="i">, </span><a :href="`https://pypi.org/project/${name}/`" target="_blank" class="link">{{ name }}</a>
          </template>
        </p>
      </UContainer>
    </section>

    <section id="about" class="bg-default pb-20 md:pb-32">
      <UContainer>
        <TextFill :text="list('about.text')[0]" class="display text-5xl font-bold leading-[.95] text-highlighted sm:text-7xl xl:text-8xl"/>
        <div class="mt-12 grid gap-10 lg:grid-cols-12">
          <p class="max-w-lg text-xl lg:col-span-5">{{ list('about.text')[1] }}</p>
          <dl class="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <div v-for="fact in list('about.facts')" :key="fact.name">
              <dt class="text-base text-muted">{{ fact.name }}</dt>
              <dd class="font-bold text-highlighted">{{ fact.value }}</dd>
            </div>
          </dl>
        </div>
      </UContainer>
    </section>

    <section id="experience" class="bg-muted py-20 md:py-32">
      <UContainer>
        <TextRise :text="$t('experience.title')" class="text-7xl sm:text-9xl"/>
        <ol class="mt-14 space-y-20">
          <li v-for="job in list('experience.jobs')" :key="job.period" class="grid gap-x-10 gap-y-5 lg:grid-cols-12">
            <div class="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <TextRise tag="h3" :text="job.company" class="text-5xl sm:text-7xl"/>
              <p class="mt-3 font-bold text-highlighted">{{ job.role }}</p>
              <p>{{ job.period }}</p>
            </div>
            <ul class="space-y-5 text-xl leading-snug lg:col-span-6 lg:col-start-7">
              <li v-for="point in job.points" :key="point">{{ point }}</li>
            </ul>
          </li>
        </ol>
      </UContainer>
    </section>

    <section id="skills" class="py-20 md:py-32">
      <UContainer>
        <TextRise :text="$t('skills.title')" class="text-7xl sm:text-9xl"/>
        <dl class="mt-14 space-y-8">
          <div v-for="group in skills" :key="group.key" class="grid gap-x-10 gap-y-1 lg:grid-cols-12">
            <dt class="text-xl lg:col-span-3 lg:pt-2">{{ $t(`skills.${group.key}`) }}</dt>
            <dd class="display text-4xl font-semibold leading-none text-highlighted sm:text-5xl lg:col-span-9">{{ group.names.join(', ') }}</dd>
          </div>
        </dl>

        <TextRise id="services" :text="$t('services.title')" class="mt-28 text-6xl sm:text-8xl"/>
        <p class="mt-4 max-w-xl text-xl">{{ $t('services.lead') }}</p>
        <dl class="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
          <div v-for="service in list('services.items')" :key="service.title">
            <dt class="display text-3xl text-highlighted sm:text-4xl">{{ service.title }}</dt>
            <dd class="mt-3 max-w-lg">{{ service.text }}</dd>
          </div>
        </dl>
      </UContainer>
    </section>

    <section id="contact">
      <div class="field" style="--field: var(--color-signal); --ink: #101114; --btn-ink: #fff">
        <UContainer class="py-20 md:py-28">
          <TextRise :text="$t('contact.title')" class="max-w-5xl text-6xl sm:text-8xl"/>
          <a :href="`mailto:${email}`" class="email display mt-14 block whitespace-nowrap">{{ email }}</a>
          <div class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button type="button" class="btn copy" @click="copy">{{ copied ? $t('contact.copied') : $t('contact.copy') }}</button>
            <NavFooterLinks/>
          </div>
        </UContainer>
      </div>
      <UContainer class="grid gap-10 py-20 lg:grid-cols-12">
        <p class="max-w-sm text-2xl leading-snug text-highlighted lg:col-span-4">{{ $t('contact.lead') }}</p>
        <NavContactForm class="lg:col-span-7 lg:col-start-6"/>
      </UContainer>
    </section>
  </div>
</template>

<script lang="ts" setup>
const { t, tm, rt } = useI18n()
const localePath = useLocalePath()
const { public: { siteUrl } } = useRuntimeConfig()
const { data: projects } = await useProjects()
const clientWork = computed(() => projects.value?.filter(p => p.kind === 'client') ?? [])
const otherWork = computed(() => projects.value?.filter(p => p.kind !== 'client') ?? [])

const { stack } = useStack()
const skills = [['ai', 'ai'], ['backend', 'backend'], ['database', 'database'], ['cloud', 'ci/cd'], ['observability', 'observability'], ['frontend', 'frontend']]
  .map(([key, category]) => ({ key, names: stack.value.filter(s => s.category === category).map(s => s.title) }))

const email = 'chaliukvladyslav@gmail.com'
const copied = ref(false)
const copy = async () => {
  await navigator.clipboard.writeText(email)
  copied.value = true
  setTimeout(() => copied.value = false, 2000)
}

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

<style scoped>
.email { font-size: 9.4vw; transition: letter-spacing .6s var(--ease-heavy), font-weight .6s; font-weight: 600; }
@media (min-width: 100rem) { .email { font-size: 9.2rem; } }
@media (hover: hover) { .email:hover { font-weight: 900; letter-spacing: -.02em; } }
.copy::before { background: #fff; }
.photo { animation: wipe-up 1.1s .15s var(--ease-heavy) backwards; }
@keyframes wipe-up { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); } }
</style>

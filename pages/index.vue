<template>
  <div>
    <section class="border-b border-default">
      <UContainer class="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p class="mb-4 text-muted">Python Backend Engineer in Kyiv, open to remote</p>
          <h1 class="text-4xl font-bold leading-tight text-highlighted sm:text-5xl lg:text-6xl">
            I build the backend your product runs on
          </h1>
          <p class="mt-6 max-w-xl text-lg text-toned">
            APIs, SaaS platforms and AI document processing with FastAPI, Django and PostgreSQL. As Lead Backend Engineer at Qubiko, I have shipped backends for 10+ products.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <UButton to="/#contact" label="Discuss your project" size="xl"/>
            <UButton to="/cv.pdf" external target="_blank" label="Download CV" icon="mdi:download" variant="outline" color="neutral" size="xl"/>
          </div>
        </div>
        <figure class="rounded-xl border border-default bg-elevated/50 p-6 sm:p-8">
          <ProjectTrace :steps="['PDF upload', 'LLM extraction', 'Catalog matching', 'Human review', 'Quote']"/>
          <figcaption class="mt-6 text-sm text-muted">
            From specification to quote: the AI pipeline I built.
            <NuxtLink to="/projects/document-processing" class="font-medium text-primary hover:underline">Read the case</NuxtLink>
          </figcaption>
        </figure>
      </UContainer>
    </section>

    <UISection id="services" title="What I can do for you" lead="I take a backend from the first design to production, or join a team that already has one.">
      <div class="grid gap-x-12 gap-y-10 md:grid-cols-2">
        <div v-for="service in services" :key="service.title" class="flex gap-4">
          <UIcon :name="service.icon" size="1.75rem" class="shrink-0 text-primary"/>
          <div>
            <h3 class="text-xl font-semibold text-highlighted">{{ service.title }}</h3>
            <p class="mt-2 text-toned">{{ service.text }}</p>
          </div>
        </div>
      </div>
    </UISection>

    <UISection id="projects" title="Client work" lead="Systems used by real businesses." is-darker>
      <div class="grid gap-6 md:grid-cols-2">
        <ProjectCard v-for="project in byKind('client')" :key="project.path" :project="project"/>
      </div>
    </UISection>

    <UISection id="products" title="My own products">
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="project in byKind('product')" :key="project.path" :project="project"/>
      </div>

      <h2 id="open-source" class="mb-10 mt-20 text-3xl font-bold text-highlighted md:text-4xl">Open source</h2>
      <div class="grid gap-6 sm:grid-cols-2">
        <ProjectCard v-for="project in byKind('opensource')" :key="project.path" :project="project"/>
      </div>
      <UButton to="https://github.com/AstralMortem?tab=repositories" target="_blank" label="More on GitHub" icon="mdi:github" variant="link" class="mt-6 px-0"/>
    </UISection>

    <UISection id="experience" title="Experience" is-darker>
      <ol>
        <li v-for="job in jobs" :key="job.company" class="grid gap-2 border-t border-default py-6 md:grid-cols-[14rem_1fr]">
          <p class="text-muted">{{ job.period }}</p>
          <div>
            <h3 class="text-xl font-semibold text-highlighted">{{ job.role }}, {{ job.company }}</h3>
            <p class="mt-2 max-w-2xl text-toned">{{ job.text }}</p>
          </div>
        </li>
      </ol>
    </UISection>

    <UISection id="skills" title="Skills">
      <StackCategoryCard title="Backend" category="backend"/>
      <StackCategoryCard title="AI" category="ai"/>
      <StackCategoryCard title="Data and messaging" category="database"/>
      <StackCategoryCard title="Cloud and DevOps" category="ci/cd"/>
      <StackCategoryCard title="Observability" category="observability"/>
      <StackCategoryCard title="Frontend" category="frontend"/>
    </UISection>

    <UISection id="about" is-darker>
      <div class="grid items-center gap-10 md:grid-cols-[18rem_1fr]">
        <NuxtImg src="/images/profile.png" alt="Vladyslav Chaliuk" width="900" format="webp" loading="lazy" class="aspect-square w-full max-w-72 rounded-xl object-cover object-[62%_50%]"/>
        <div class="max-w-2xl">
          <h2 class="text-3xl font-bold text-highlighted md:text-4xl">About me</h2>
          <p class="mt-5 text-lg text-toned">
            I have 2.5+ years of experience building production systems with FastAPI and Django. I care about clear architecture, and about being able to see what a system is doing once it is live, so I set up logs, metrics and traces along with the code.
          </p>
          <p class="mt-4 text-lg text-toned">
            I hold a bachelor's degree in Computer Science from the National University of Life and Environmental Sciences of Ukraine. I speak Ukrainian and Russian natively, and use English at work.
          </p>
        </div>
      </div>
    </UISection>

    <UISection id="contact" title="Tell me what you need built" lead="A few sentences are enough to start. I'm open to new roles and interesting projects.">
      <div class="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <NavContactForm/>
        <div>
          <h3 class="text-xl font-semibold text-highlighted">Prefer email?</h3>
          <a href="mailto:chaliukvladyslav@gmail.com" class="mt-2 inline-block break-all text-lg text-primary hover:underline">chaliukvladyslav@gmail.com</a>
          <NavFooterLinks class="mt-4"/>
        </div>
      </div>
    </UISection>
  </div>
</template>

<script lang="ts" setup>
const { data: projects } = await useAsyncData('projectList', () => queryCollection('projects').order('order', 'ASC').all())
const byKind = (kind: string) => projects.value?.filter(p => p.kind === kind)

const services = [
  { icon: 'mdi:server-network', title: 'APIs for web and mobile apps', text: 'Sign-in, payments, bookings, notifications and connections to systems you already use, such as Oracle or Nova Poshta.' },
  { icon: 'mdi:file-document-check-outline', title: 'AI document processing', text: 'Turn PDFs and other documents into structured data your team can check, search and use.' },
  { icon: 'mdi:sitemap-outline', title: 'SaaS platforms', text: 'One product for many companies, with roles, configurable workflows and strict separation of each customer\'s data.' },
  { icon: 'mdi:chart-line', title: 'Deployment and monitoring', text: 'Docker, AWS and GitHub Actions, with Grafana dashboards that show what went wrong and where.' }
]

const jobs = [
  { period: 'July 2026 to present', role: 'Lead Backend Engineer', company: 'Qubiko', text: 'Backends for 10+ client and internal products, most of them owned from design to production. I also created the company\'s FastAPI template and the monitoring stack used across all projects.' },
  { period: 'June to July 2026', role: 'Python Developer', company: 'Digital Invest Advisor', text: 'Backend development for a fintech product, under NDA.' },
  { period: 'February to September 2025', role: 'Full Stack Engineer', company: 'RoarMotoroff', text: 'An online store for car parts, built from concept to deployment: catalog, orders, inventory, delivery and monitoring.' },
  { period: 'April 2024 to February 2025', role: 'Python Developer', company: 'Self-employed', text: 'Open-source libraries for FastAPI, Django and Telegram, and an AI platform that monitors Telegram channels and drafts replies.' }
]

const description = 'Python Backend Engineer building APIs, SaaS platforms and AI document processing with FastAPI, Django and PostgreSQL. Kyiv, open to remote.'
useSeoMeta({
  title: 'Vladyslav Chaliuk | Python Backend Engineer',
  description,
  ogTitle: 'Vladyslav Chaliuk | Python Backend Engineer',
  ogDescription: description,
  ogImage: 'https://vladyslavchaliuk.onrender.com/images/og.png',
  twitterCard: 'summary_large_image'
})
</script>

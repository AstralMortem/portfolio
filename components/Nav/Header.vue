<template>
  <header class="sticky top-0 z-50 bg-default transition-transform duration-500 ease-heavy" :class="{ '-translate-y-full focus-within:translate-y-0': hidden && !menuOpen }">
    <UContainer class="flex h-16 items-center justify-between gap-4">
      <NuxtLink :to="localePath('/')" class="display truncate text-2xl">{{ $t('name') }}</NuxtLink>

      <div class="flex shrink-0 items-center gap-2 sm:gap-6">
        <nav class="hidden gap-6 lg:flex" :aria-label="$t('nav.main')">
          <NuxtLink v-for="item in menuItems" :key="item.link" :to="item.link" class="nav-link">{{ item.text }}</NuxtLink>
          <NuxtLink :to="`${localePath('/')}#contact`" class="nav-link font-bold">{{ $t('nav.contact') }}</NuxtLink>
        </nav>
        <NuxtLink
          v-for="other in others" :key="other.code" :to="switchLocalePath(other.code)" :aria-label="other.name" :lang="other.code" :hreflang="other.code"
          class="nav-link px-1 py-2 font-bold">{{ other.code === 'uk' ? 'UA' : 'EN' }}</NuxtLink>
        <UIColorMode/>
        <UButton
          :icon="menuOpen ? 'mdi:close' : 'mdi:menu'" variant="ghost" color="neutral" size="xl" class="lg:hidden"
          :aria-label="menuOpen ? $t('nav.close') : $t('nav.open')" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen"/>
      </div>
    </UContainer>

    <Transition name="menu">
      <nav v-if="menuOpen" class="absolute inset-x-0 top-full h-[calc(100svh-4rem)] bg-default lg:hidden" :aria-label="$t('nav.main')">
        <UContainer class="flex flex-col gap-3 py-8">
          <NuxtLink v-for="item in [...menuItems, { text: $t('nav.contact'), link: `${localePath('/')}#contact` }]" :key="item.link" :to="item.link" class="display text-6xl" @click="menuOpen = false">
            {{ item.text }}
          </NuxtLink>
        </UContainer>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
defineProps<{ menuItems: { text: string, link: string }[] }>()

const menuOpen = ref(false)
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { locale, locales } = useI18n()
const others = computed(() => locales.value.filter(l => l.code !== locale.value))

// Out of the way while reading down, back as soon as the reader scrolls up.
const hidden = ref(false)
let last = 0
const onScroll = () => {
  if (Math.abs(scrollY - last) < 6) return
  hidden.value = scrollY > last && scrollY > 200
  last = scrollY
}
onMounted(() => addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => removeEventListener('scroll', onScroll))
</script>

<style scoped>
.nav-link { background: linear-gradient(currentColor, currentColor) 0 85% / 0 2px no-repeat; transition: background-size .4s var(--ease-heavy); }
.nav-link:hover { background-size: 100% 2px; }
.menu-enter-active, .menu-leave-active { transition: clip-path .5s var(--ease-heavy); }
.menu-enter-from, .menu-leave-to { clip-path: inset(0 0 100% 0); }
.menu-enter-to, .menu-leave-from { clip-path: inset(0); }
</style>

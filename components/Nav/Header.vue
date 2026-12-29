<template>
  <header class="sticky top-0 z-50 border-b border-default bg-default/90 backdrop-blur">
    <UContainer class="flex h-16 items-center justify-between gap-3">
      <NuxtLink :to="localePath('/')" class="truncate font-display text-lg font-bold text-highlighted">{{ $t('name') }}</NuxtLink>

      <div class="flex shrink-0 items-center gap-1">
        <nav class="hidden lg:flex" :aria-label="$t('nav.main')">
          <UButton v-for="item in menuItems" :key="item.link" :to="item.link" :label="item.text" variant="ghost" color="neutral" active-variant="ghost"/>
        </nav>
        <UButton
          v-for="other in others" :key="other.code" :to="switchLocalePath(other.code)" :label="other.code === 'uk' ? 'UA' : 'EN'"
          :aria-label="other.name" :lang="other.code" :hreflang="other.code" variant="ghost" color="neutral" icon="mdi:web" active-variant="ghost"/>
        <UIColorMode/>
        <UButton :to="`${localePath('/')}#contact`" :label="$t('nav.contact')" class="ml-1 hidden sm:inline-flex"/>
        <UButton
          :icon="mobileMenuOpen ? 'mdi:close' : 'mdi:menu'" variant="ghost" color="neutral" class="lg:hidden"
          :aria-label="mobileMenuOpen ? $t('nav.close') : $t('nav.open')" :aria-expanded="mobileMenuOpen"
          @click="mobileMenuOpen = !mobileMenuOpen"/>
      </div>
    </UContainer>

    <nav v-if="mobileMenuOpen" class="border-t border-default lg:hidden" :aria-label="$t('nav.main')">
      <UContainer class="flex flex-col py-2">
        <NuxtLink v-for="item in [...menuItems, { text: $t('nav.contact'), link: `${localePath('/')}#contact` }]" :key="item.link" :to="item.link" class="py-3 text-lg" @click="mobileMenuOpen = false">
          {{ item.text }}
        </NuxtLink>
      </UContainer>
    </nav>
    <div class="read-progress absolute inset-x-0 -bottom-px h-0.5 bg-primary" aria-hidden="true"/>
  </header>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { locale, locales } = useI18n()
const others = computed(() => locales.value.filter(l => l.code !== locale.value))

defineProps<{ menuItems: { text: string, link: string }[] }>()
</script>

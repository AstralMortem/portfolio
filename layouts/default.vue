<template>
  <div class="min-h-screen bg-default text-default">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-inverted focus:px-4 focus:py-2 focus:text-inverted">{{ $t('nav.skip') }}</a>
    <NavHeader :menu-items="menuItems"/>
    <main id="main" tabindex="-1" class="outline-none">
      <slot />
    </main>
    <NavFooter :menu-items="menuItems"/>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n()
const localePath = useLocalePath()
const menuItems = computed(() => ['projects', 'experience', 'skills', 'about'].map(id => ({
  text: t(`nav.${id}`), link: `${localePath('/')}#${id}`
})))
</script>

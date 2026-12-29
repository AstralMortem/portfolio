<template>
  <header class="sticky top-0 z-50 border-b border-default bg-default/90 backdrop-blur">
    <UContainer class="flex h-16 items-center justify-between gap-4">
      <NuxtLink to="/" class="font-display text-lg font-bold text-highlighted">Vladyslav Chaliuk</NuxtLink>

      <div class="flex items-center gap-1">
        <nav class="hidden md:flex" aria-label="Main">
          <UButton v-for="item in menuItems" :key="item.link" :to="item.link" :label="item.text" variant="ghost" color="neutral" active-variant="ghost"/>
        </nav>
        <UIColorMode/>
        <UButton to="/#contact" label="Contact" class="ml-1"/>
        <UButton
          :icon="mobileMenuOpen ? 'mdi:close' : 'mdi:menu'" variant="ghost" color="neutral" class="md:hidden"
          :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'" :aria-expanded="mobileMenuOpen"
          @click="mobileMenuOpen = !mobileMenuOpen"/>
      </div>
    </UContainer>

    <nav v-if="mobileMenuOpen" class="border-t border-default md:hidden" aria-label="Mobile">
      <UContainer class="flex flex-col py-2">
        <NuxtLink v-for="item in menuItems" :key="item.link" :to="item.link" class="py-3 text-lg" @click="mobileMenuOpen = false">
          {{ item.text }}
        </NuxtLink>
      </UContainer>
    </nav>
  </header>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)

defineProps<{ menuItems: { text: string, link: string }[] }>()
</script>

<template>
  <footer class="border-t border-default py-10">
    <UContainer class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
      <p class="text-sm text-muted">&copy; {{ new Date().getFullYear() }} {{ $t('name') }}, {{ $t('footer.place') }}</p>
      <nav class="flex flex-wrap gap-x-5 gap-y-2 text-sm" :aria-label="$t('nav.footer')">
        <NuxtLink v-for="item in menuItems" :key="item.link" :to="item.link" class="text-muted hover:text-primary">
          {{ item.text }}
        </NuxtLink>
      </nav>
      <NavFooterLinks/>
    </UContainer>
  </footer>
</template>

<script lang="ts" setup>
defineProps<{ menuItems: { text: string, link: string }[] }>()
</script>

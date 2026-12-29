<template>
  <div class="-ml-2 flex gap-1">
    <UButton v-for="link in links" :key="link.link" :icon="link.icon" :to="link.link" :aria-label="link.label" target="_blank" size="xl" variant="ghost" color="neutral"/>
  </div>
</template>

<script lang="ts" setup>
const links = [{
  icon: 'mdi:github',
  label: 'GitHub',
  link: 'https://github.com/AstralMortem'
}, {
  icon:'mdi:linkedin',
  label: 'LinkedIn',
  link: 'https://www.linkedin.com/in/vladyslav-chaliuk/'
}, {
  icon: 'mdi:instagram',
  label: 'Instagram',
  link: 'https://www.instagram.com/mamkin_muzikant'
}]
</script>

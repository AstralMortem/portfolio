<template>
  <ul class="flex flex-wrap gap-x-6 gap-y-1">
    <li v-for="link in links" :key="link.link"><a :href="link.link" target="_blank" rel="me noopener" class="link">{{ link.label }}</a></li>
  </ul>
</template>

<script lang="ts" setup>
const links = [{
  label: 'GitHub',
  link: 'https://github.com/AstralMortem'
}, {
  label: 'LinkedIn',
  link: 'https://www.linkedin.com/in/vladyslav-chaliuk/'
}, {
  label: 'Instagram',
  link: 'https://www.instagram.com/vlxdyslxvv'
}]
</script>

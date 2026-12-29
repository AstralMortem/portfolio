<template>
  <div class="min-h-screen bg-default text-default">
    <NavHeader :menu-items="menuItems"/>
    <main>
      <slot />
    </main>
    <NavFooter :menu-items="menuItems"/>
  </div>
</template>

<script lang="ts" setup>
const menuItems = [
  {text: 'Services', link: '/#services'},
  {text: 'Work', link: '/#projects'},
  {text: 'Experience', link: '/#experience'},
  {text: 'Skills', link: '/#skills'},
  {text: 'About', link: '/#about'}
]
</script>

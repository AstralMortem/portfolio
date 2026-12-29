<template>
  <footer class="py-8">
    <UContainer class="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 text-base">
      <p>&copy; {{ new Date().getFullYear() }} {{ $t('name') }}, {{ $t('footer.place') }}</p>
      <NavFooterLinks/>
    </UContainer>
  </footer>
</template>

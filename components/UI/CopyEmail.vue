<template>
  <div class="flex items-center gap-1">
    <a :href="`mailto:${email}`" class="break-all text-lg text-primary hover:underline">{{ email }}</a>
    <UButton :icon="copied ? 'mdi:check' : 'mdi:content-copy'" :aria-label="copied ? $t('contact.copied') : $t('contact.copy')" variant="ghost" color="neutral" @click="copy(email)"/>
  </div>
</template>

<script setup lang="ts">
const email = 'chaliukvladyslav@gmail.com'
const copied = ref(false)
const copy = async (text: string) => {
  await navigator.clipboard.writeText(text)
  copied.value = true
  setTimeout(() => copied.value = false, 2000)
}
</script>

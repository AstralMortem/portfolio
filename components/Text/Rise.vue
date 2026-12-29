<template>
  <component :is="tag" ref="el" :class="state">
    <template v-for="(word, i) in text.split(' ')" :key="i"><span class="mask"><span :style="{ '--i': i }">{{ word }}</span></span>{{ ' ' }}</template>
  </component>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ text: string, tag?: string }>(), { tag: 'h2' })

// Visible from the start; only text still below the screen is hidden, then raised when it arrives.
const el = ref<HTMLElement>()
const state = ref('')
let observer: IntersectionObserver | undefined
onMounted(() => {
  if (!el.value || el.value.getBoundingClientRect().top < innerHeight || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  state.value = 'armed'
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    state.value = 'shown'
    observer?.disconnect()
  }, { rootMargin: '0px 0px -12% 0px' })
  observer.observe(el.value)
})
onUnmounted(() => observer?.disconnect())
</script>

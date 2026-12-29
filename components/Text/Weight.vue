<template>
  <h1 ref="el" class="weight">
    <span class="sr-only">{{ lines.join(' ') }}</span>
    <span v-for="(line, l) in lines" :key="l" class="inline sm:block sm:whitespace-nowrap" aria-hidden="true">
      <template v-for="(word, w) in line.split(' ')" :key="w"><span class="inline-block whitespace-nowrap"><span v-for="(letter, i) in word" :key="i" class="letter">{{ letter }}</span></span>{{ ' ' }}</template>
    </span>
  </h1>
</template>

<script setup lang="ts">
defineProps<{ lines: string[] }>()

const REST = 560
const FULL = 1000
const el = ref<HTMLElement>()
let stop = () => {}

// Letters get heavier near the pointer. On load a wave of weight crosses the headline once.
onMounted(() => {
  if (!el.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const root = el.value
  const letters = [...root.querySelectorAll<HTMLElement>('.letter')].map(node => ({ node, x: 0, y: 0, weight: REST }))
  let pointer: { x: number, y: number } | undefined
  let reach = 0
  let frame = 0
  let start = Infinity

  const measure = () => {
    const box = root.getBoundingClientRect()
    for (const letter of letters) {
      const rect = letter.node.getBoundingClientRect()
      letter.x = rect.left - box.left + rect.width / 2
      letter.y = rect.top - box.top + rect.height / 2
    }
    reach = Math.max(140, box.width * 0.2)
  }
  const tick = (now: number) => {
    const intro = now - start < 1500
    const wave = (now - start) / 1500 * (root.offsetWidth + reach * 2) - reach
    let moving = intro
    for (const letter of letters) {
      const distance = pointer
        ? Math.hypot(letter.x - pointer.x, letter.y - pointer.y)
        : intro ? Math.abs(letter.x - wave) : Infinity
      const near = Math.max(0, 1 - distance / reach)
      const target = REST + (FULL - REST) * near * near * (3 - 2 * near)
      letter.weight += (target - letter.weight) * 0.16
      if (Math.abs(target - letter.weight) > 1) moving = true
      letter.node.style.fontWeight = String(Math.round(letter.weight))
    }
    frame = moving ? requestAnimationFrame(tick) : 0
  }
  const wake = () => { frame ||= requestAnimationFrame(tick) }
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const box = root.getBoundingClientRect()
    pointer = { x: event.clientX - box.left, y: event.clientY - box.top }
    wake()
  }
  const leave = () => {
    pointer = undefined
    wake()
  }

  document.fonts.ready.then(() => {
    measure()
    start = performance.now()
    wake()
  })
  addEventListener('resize', measure)
  root.addEventListener('pointermove', move)
  root.addEventListener('pointerleave', leave)
  stop = () => {
    removeEventListener('resize', measure)
    cancelAnimationFrame(frame)
  }
})
onUnmounted(() => stop())
</script>

<style scoped>
.weight {
  font-size: 18.5vw;
  font-weight: 560;
  line-height: .84;
  text-wrap: wrap;
  cursor: default;
}
@media (min-width: 40rem) { .weight { font-size: min(15vw, 19rem); } }
@media (min-width: 64rem) { .weight { font-size: clamp(6rem, min(12.5vw, 19.5svh), 14rem); } }
</style>

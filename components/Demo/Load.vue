<template>
  <figure class="field text-[var(--ink)]" style="--field: #101114; --ink: #f2f3f5; --btn-ink: #101114">
    <UContainer class="py-16 md:py-20">
      <div class="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
        <TextRise :text="$t('load.heading')" class="text-6xl sm:text-8xl"/>
        <p class="max-w-lg text-lg">{{ $t('load.lead') }}</p>
      </div>

      <div class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="button" class="btn" :disabled="running" @click="run"><UIcon name="mdi:play"/>{{ $t('load.send', { count }) }}</button>
        <div class="flex gap-4" role="group" :aria-label="$t('load.count')">
          <button
            v-for="value in counts" :key="value" type="button" class="cursor-pointer py-2 disabled:cursor-default" :class="value === count ? 'link font-bold' : 'opacity-70 hover:opacity-100'"
            :aria-pressed="value === count" :disabled="running" @click="pick(value)">{{ value }}</button>
        </div>
        <p class="display ml-auto text-5xl tabular-nums" aria-hidden="true">{{ decimal(elapsed) }} {{ $t('load.sec') }}</p>
      </div>

      <div ref="el" class="mt-6 grid gap-x-10 gap-y-12 lg:grid-cols-2" :style="{ '--t': elapsed / result.before.seconds }">
        <div v-for="side in sides" :key="side.key">
          <div class="flex h-56 items-end gap-px border-b-2 border-current sm:h-64 sm:gap-[2px]" aria-hidden="true">
            <span
              v-for="n in count" :key="n" class="bar h-full min-w-0 flex-1 origin-bottom"
              :class="n > side.finished ? 'bg-white/30' : side.fails(n) ? 'bg-signal' : 'bg-white'"
              :style="{ '--f': n / count * side.seconds / result.before.seconds }"/>
          </div>
          <h3 class="mt-4 text-3xl font-semibold">{{ $t(`load.${side.key}`) }}</h3>
          <p class="mt-2 flex flex-wrap items-end gap-x-4">
            <span class="display text-8xl tabular-nums sm:text-9xl" :class="{ 'text-signal': side.ok < count }">{{ side.succeeded }}</span>
            <span class="pb-2 leading-snug">{{ $t('load.ok', { count }) }}<br>{{ $t('load.slowest', { seconds: decimal(side.seconds) }) }}</span>
          </p>
        </div>
      </div>
      <p class="sr-only" role="status">{{ done ? $t('load.done', { count, before: result.before.ok, after: result.after.ok }) : '' }}</p>
      <figcaption class="mt-10 max-w-3xl text-base opacity-80">{{ $t('load.caption') }}</figcaption>
    </UContainer>
  </figure>
</template>

<script setup lang="ts">
// Measured totals. Only the order and spacing of the bars is drawn, not measured.
const results = {
  60: { before: { ok: 32, seconds: 4.6 }, after: { ok: 60, seconds: 0.98 } },
  100: { before: { ok: 16, seconds: 12.2 }, after: { ok: 100, seconds: 1.63 } }
}
type Count = keyof typeof results
const counts: Count[] = [60, 100]

const { locale } = useI18n()
const el = ref<HTMLElement>()
const count = ref<Count>(100)
const result = computed(() => results[count.value])
const elapsed = ref(result.value.before.seconds)
const running = ref(false)
const done = ref(false)
let frame = 0
let observer: IntersectionObserver | undefined
const decimal = (value: number) => value.toLocaleString(locale.value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })

const sides = computed(() => (['before', 'after'] as const).map((key) => {
  const { ok, seconds } = result.value[key]
  const finished = Math.floor(Math.min(1, elapsed.value / seconds) * count.value)
  return {
    key, ok, seconds, finished,
    succeeded: Math.floor(finished * ok / count.value),
    // Spreads the failures evenly.
    fails: (n: number) => Math.floor(n * ok / count.value) === Math.floor((n - 1) * ok / count.value)
  }
}))

const finish = () => {
  elapsed.value = result.value.before.seconds
  running.value = false
}
const pick = (value: Count) => {
  count.value = value
  done.value = false
  finish()
}
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const run = () => {
  observer?.disconnect()
  done.value = false
  if (reduced()) {
    finish()
    done.value = true
    return
  }
  running.value = true
  const start = performance.now()
  const step = (now: number) => {
    elapsed.value = Math.max(0, now - start) / 1000
    if (elapsed.value < result.value.before.seconds) {
      frame = requestAnimationFrame(step)
    } else {
      finish()
      done.value = true
    }
  }
  frame = requestAnimationFrame(step)
}
// Plays once by itself when the bars come into view.
onMounted(() => {
  if (reduced() || !el.value) return
  observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && run(), { threshold: 0.35 })
  observer.observe(el.value)
})
onUnmounted(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
</script>

<style scoped>
.bar { transform: scaleY(min(var(--t), var(--f))); }
</style>

<template>
  <figure>
    <div class="flex flex-wrap items-center gap-3">
      <UButton :label="$t('load.send', { count })" icon="mdi:play" size="xl" :disabled="running" @click="run"/>
      <div class="flex gap-1" role="group" :aria-label="$t('load.count')">
        <UButton
          v-for="value in counts" :key="value" :label="String(value)" :variant="value === count ? 'soft' : 'ghost'" color="neutral" size="lg"
          :aria-pressed="value === count" :disabled="running" @click="pick(value)"/>
      </div>
      <p class="font-mono text-lg tabular-nums text-highlighted" aria-hidden="true">{{ decimal(elapsed) }} {{ $t('load.sec') }}</p>
    </div>

    <div class="mt-6 grid gap-5 md:grid-cols-2">
      <div v-for="side in sides" :key="side.key" class="rounded-2xl border border-default bg-default p-5 sm:p-6">
        <h3 class="text-xl font-semibold text-highlighted">{{ $t(`load.${side.key}`) }}</h3>
        <div class="mt-5 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1" aria-hidden="true">
          <span
            v-for="n in count" :key="n" class="aspect-square rounded-full transition-colors duration-200"
            :class="n > side.finished ? 'bg-accented' : side.fails(n) ? 'bg-error' : 'bg-success'"/>
        </div>
        <p class="mt-5 text-3xl font-bold tabular-nums" :class="side.ok === count ? 'text-success' : 'text-error'">
          {{ $t('load.ok', { ok: side.ok, count }) }}
        </p>
        <p class="mt-1 text-muted">{{ $t('load.slowest', { seconds: decimal(side.seconds) }) }}</p>
      </div>
    </div>
    <p class="sr-only" role="status">{{ done ? $t('load.done', { count, before: result.before.ok, after: result.after.ok }) : '' }}</p>
    <figcaption class="mt-5 max-w-3xl text-sm text-muted">{{ $t('load.caption') }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
// Measured totals. Only the order and spacing of the dots is drawn, not measured.
const results = {
  60: { before: { ok: 32, seconds: 4.6 }, after: { ok: 60, seconds: 0.98 } },
  100: { before: { ok: 16, seconds: 12.2 }, after: { ok: 100, seconds: 1.63 } }
}
type Count = keyof typeof results
const counts: Count[] = [60, 100]

const { locale } = useI18n()
const count = ref<Count>(100)
const result = computed(() => results[count.value])
const elapsed = ref(result.value.before.seconds)
const running = ref(false)
const done = ref(false)
let frame = 0
const decimal = (value: number) => value.toLocaleString(locale.value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })

const sides = computed(() => (['before', 'after'] as const).map((key) => {
  const { ok, seconds } = result.value[key]
  return {
    key, ok, seconds,
    finished: Math.floor(Math.min(1, elapsed.value / seconds) * count.value),
    // Spreads the failures evenly over the grid.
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
const run = () => {
  done.value = false
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
onUnmounted(() => cancelAnimationFrame(frame))
</script>

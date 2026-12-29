<template>
  <figure class="bg-[#101114] p-5 text-[#f2f3f5] sm:p-8">
    <p class="display text-3xl sm:text-4xl">{{ $t('match.title') }}</p>

    <div class="mt-5 flex flex-wrap gap-x-6 gap-y-1" role="group" :aria-label="$t('match.pick')">
      <button
        v-for="request in requests" :key="request.id" type="button" class="cursor-pointer py-1" :class="request.id === selected.id ? 'link font-bold' : 'opacity-75 hover:opacity-100'"
        :aria-pressed="request.id === selected.id" @click="select(request)">{{ $t(`match.use.${request.id}`) }}</button>
    </div>

    <p class="mt-4 text-base sm:text-lg">
      {{ $t('match.line', { use: $t(`match.use.${selected.use}`).toLowerCase(), lumens: number(selected.lumens), cct: selected.cct }) }}
      <label class="whitespace-nowrap">
        <span class="sr-only">{{ $t('match.protection') }}</span>
        <select v-model.number="ip" class="cursor-pointer bg-signal px-2 py-0.5 font-bold text-[#101114]">
          <option v-for="value in [20, 44, 54, 65, 66]" :key="value" :value="value">IP{{ value }}</option>
        </select>
      </label>
    </p>

    <TransitionGroup tag="ol" name="rank" class="relative mt-5" aria-live="polite">
      <li v-for="match in matches" :key="match.product.sku" class="border-t border-white/25 py-3">
        <div class="flex items-baseline justify-between gap-3">
          <span class="text-xl font-semibold">{{ match.product.sku }}</span>
          <span class="display text-4xl tabular-nums" :class="{ 'text-signal': match.rejected }">{{ match.rejected ? $t('match.rejected') : match.score }}</span>
        </div>
        <div class="mt-1 h-1 bg-white/15" aria-hidden="true">
          <div class="h-full origin-left bg-white transition-transform duration-700 ease-heavy" :style="{ transform: `scaleX(${match.score / 100})` }"/>
        </div>
        <ul class="mt-2 flex flex-wrap gap-x-4 text-sm">
          <li v-for="reason in match.reasons" :key="reason.key" :class="reason.ok ? 'opacity-80' : 'text-signal line-through'">
            <span class="sr-only">{{ reason.ok ? $t('match.fits') : $t('match.differs') }}</span>
            {{ $t(`match.reason.${reason.key}`, { have: number(reason.have, reason.key) }) }}
          </li>
        </ul>
      </li>
    </TransitionGroup>

    <figcaption class="border-t border-white/25 pt-4 text-sm opacity-80">{{ $t('match.caption') }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
import { matchRequest, requests, type Request } from '~/utils/match'

const { locale } = useI18n()
const selected = ref(requests[1]!)
const ip = ref(selected.value.ip)
const matches = computed(() => matchRequest({ ...selected.value, ip: ip.value }))

const select = (request: Request) => {
  selected.value = request
  ip.value = request.ip
}
const number = (value: number, key = 'lumens') => key === 'lumens' ? value.toLocaleString(locale.value) : String(value)
</script>

<style scoped>
.rank-move, .rank-enter-active { transition: transform .5s cubic-bezier(.2, .8, .2, 1), opacity .3s; }
.rank-enter-from { opacity: 0; transform: translateX(1.5rem); }
.rank-leave-active { display: none; }
@media (prefers-reduced-motion: reduce) {
  .rank-move, .rank-enter-active { transition: none; }
}
</style>

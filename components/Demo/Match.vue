<template>
  <figure class="rounded-2xl border border-default bg-elevated/50 p-5 shadow-xl shadow-black/5 sm:p-6">
    <p class="font-semibold text-highlighted">{{ $t('match.title') }}</p>

    <div class="mt-3 flex flex-wrap gap-2" role="group" :aria-label="$t('match.pick')">
      <UButton
        v-for="request in requests" :key="request.id" :label="$t(`match.use.${request.id}`)" size="sm"
        :variant="request.id === selected.id ? 'solid' : 'outline'" :color="request.id === selected.id ? 'primary' : 'neutral'"
        :aria-pressed="request.id === selected.id" @click="select(request)"/>
    </div>

    <p class="mt-4 rounded-lg bg-default px-3 py-2.5 font-mono text-xs leading-relaxed text-toned sm:text-sm">
      {{ $t('match.line', { use: $t(`match.use.${selected.use}`).toLowerCase(), lumens: number(selected.lumens), cct: selected.cct }) }}
      <label class="whitespace-nowrap">
        <span class="sr-only">{{ $t('match.protection') }}</span>
        <select v-model.number="ip" class="cursor-pointer rounded border border-accented bg-elevated px-1 py-0.5 font-semibold text-primary">
          <option v-for="value in [20, 44, 54, 65, 66]" :key="value" :value="value">IP{{ value }}</option>
        </select>
      </label>
    </p>

    <TransitionGroup tag="ol" name="rank" class="relative mt-4 space-y-2" aria-live="polite">
      <li v-for="(match, i) in matches" :key="match.product.sku" class="rounded-lg border bg-default p-3 transition-colors" :class="i === 0 && !match.rejected ? 'border-primary' : 'border-default'">
        <div class="flex items-baseline justify-between gap-3">
          <span class="font-mono text-sm font-semibold text-highlighted">{{ match.product.sku }}</span>
          <span class="font-mono text-sm" :class="match.rejected ? 'text-error' : 'text-highlighted'">{{ match.rejected ? $t('match.rejected') : `${match.score} / 100` }}</span>
        </div>
        <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-accented/60" aria-hidden="true">
          <div class="h-full origin-left rounded-full bg-primary transition-transform duration-700 ease-out motion-reduce:transition-none" :style="{ transform: `scaleX(${match.score / 100})` }"/>
        </div>
        <ul class="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
          <li v-for="reason in match.reasons" :key="reason.key" class="inline-flex items-center gap-1">
            <UIcon :name="reason.ok ? 'mdi:check' : 'mdi:close'" :class="reason.ok ? 'text-success' : 'text-error'"/>
            <span class="sr-only">{{ reason.ok ? $t('match.fits') : $t('match.differs') }}</span>
            {{ $t(`match.reason.${reason.key}`, { have: number(reason.have, reason.key) }) }}
          </li>
        </ul>
      </li>
    </TransitionGroup>

    <figcaption class="mt-4 text-sm text-muted">
      {{ $t('match.caption') }} <slot/>
    </figcaption>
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

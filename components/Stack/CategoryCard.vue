<template>
  <div class="grid gap-3 border-t border-default py-5 md:grid-cols-[14rem_1fr]">
    <h3 class="text-lg font-semibold text-highlighted">{{ title }}</h3>
    <div class="flex flex-wrap gap-2">
      <StackInfo v-for="stack in getStacksByCategory(category)" :key="stack.title" :stack="stack"/>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps<{ title: string, category: string }>()

const {getStacksByCategory} = useStack()
</script>

<script setup>
/**
 * Props
 */
const props = defineProps({
  items: {
    type: Array,
    required: true,
    default: () => [],
  },
})

/**
 * Format cell value - display "—" for null/undefined values
 */
function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }
  return value
}

/**
 * Get all keys from items for display
 */
function getKeys() {
  if (props.items.length === 0) return []
  const allKeys = new Set()
  props.items.forEach((item) => {
    Object.keys(item).forEach((key) => allKeys.add(key))
  })
  return Array.from(allKeys)
}
</script>

<template>
  <div v-if="items.length === 0" class="text-center text-gray-500 py-8">No data available</div>
  <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-4"
    >
      <div class="space-y-2">
        <div v-for="key in getKeys()" :key="key" class="flex flex-col">
          <span class="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            {{ key }} :
            <span class="text-sm text-gray-900 font-medium">
              {{ formatValue(item[key]) }}
            </span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Additional styling if needed */
</style>

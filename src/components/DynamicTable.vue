<script setup>
import { computed } from 'vue'

/**
 * Props
 */
const props = defineProps({
  items: {
    type: Array,
    required: true,
    default: () => [],
  },
  sortableColumns: {
    type: Array,
    default: () => [],
  },
  sortColumn: {
    type: String,
    default: null,
  },
  sortDirection: {
    type: String,
    default: 'asc',
  },
})

/**
 * Emits
 */
const emit = defineEmits(['sort'])

/**
 * Extract column headers dynamically from the first item's keys
 * This ensures the table adapts automatically when API fields change
 */
const columns = computed(() => {
  if (props.items.length === 0) {
    return []
  }
  // Get all unique keys from all items to handle cases where items have different fields
  const allKeys = new Set()
  props.items.forEach((item) => {
    Object.keys(item).forEach((key) => allKeys.add(key))
  })
  return Array.from(allKeys)
})

/**
 * Check if a column is sortable
 */
function isSortable(column) {
  return props.sortableColumns.includes(column)
}

/**
 * Handle column header click
 */
function handleHeaderClick(column) {
  if (isSortable(column)) {
    emit('sort', column)
  }
}

/**
 * Get sort indicator for column header
 */
function getSortIndicator(column) {
  if (props.sortColumn !== column) return ''
  return props.sortDirection === 'asc' ? ' ↑' : ' ↓'
}

/**
 * Format cell value - display "—" for null/undefined values
 */
function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }
  return value
}
</script>

<template>
  <div class="overflow-x-auto">
    <table class="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
      <thead class="bg-gray-50">
        <tr>
          <th
            v-for="column in columns"
            :key="column"
            :class="[
              'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b',
              isSortable(column) ? 'cursor-pointer hover:bg-gray-100 transition-colors' : '',
            ]"
            @click="handleHeaderClick(column)"
          >
            {{ column }}{{ getSortIndicator(column) }}
          </th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        <tr
          v-for="(item, index) in items"
          :key="index"
          class="hover:bg-gray-50 transition-colors"
        >
          <td
            v-for="column in columns"
            :key="column"
            class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b"
          >
            {{ formatValue(item[column]) }}
          </td>
        </tr>
      </tbody>
    </table>
    <p v-if="items.length === 0" class="text-center text-gray-500 py-8">
      No data available
    </p>
  </div>
</template>

<style scoped>
/* Additional styling if needed */
</style>


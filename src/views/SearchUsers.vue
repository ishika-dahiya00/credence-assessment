<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { getUsers } from '@/services/api'
import DynamicTable from '@/components/DynamicTable.vue'
import UserCardView from '@/components/UserCardView.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// State
const users = ref([])
const filteredUsers = ref([])
const searchQuery = ref(route.query.search || '')
const isLoading = ref(false)
const error = ref('')
const sortColumn = ref(null)
const sortDirection = ref('asc') // 'asc' or 'desc'
const viewMode = ref(localStorage.getItem('user_view_mode') || 'table')

/**
 * Get list of sortable columns (integer fields only)
 */
const sortableColumns = computed(() => {
  if (filteredUsers.value.length === 0) return []
  const firstItem = filteredUsers.value[0]
  return Object.keys(firstItem).filter((key) => isIntegerField(key))
})

/**
 * Check if a value is an integer
 */
function isInteger(value) {
  return Number.isInteger(value)
}

/**
 * Check if a field is an integer field
 */
function isIntegerField(fieldName) {
  if (filteredUsers.value.length === 0) return false
  const firstValue = filteredUsers.value[0][fieldName]
  return isInteger(firstValue)
}

/**
 * Fetch users from API
 * Uses centralized USER_API_FIELDS from config/apiFields.js
 */
async function fetchUsers() {
  isLoading.value = true
  error.value = ''

  try {
    // getUsers() uses centralized USER_API_FIELDS by default
    // Change fields in src/config/apiFields.js to update API calls
    const response = await getUsers()
    users.value = response.data.users || []
    // Apply filter after loading users (in case there's a search query from URL)
    filterUsers()
  } catch (err) {
    error.value = 'Failed to fetch users. Please try again.'
    console.error('Error fetching users:', err)
  } finally {
    isLoading.value = false
  }
}

/**
 * Filter users by firstName starting with search query
 * This is frontend-only filtering, doesn't affect API call
 */
function filterUsers() {
  if (!searchQuery.value.trim()) {
    filteredUsers.value = [...users.value]
    return
  }

  const query = searchQuery.value.toLowerCase().trim()
  filteredUsers.value = users.value.filter((user) => {
    const firstName = (user.firstName || '').toLowerCase()
    return firstName.startsWith(query)
  })
}

/**
 * Sort users by column
 * Only applies to integer fields
 */
function sortByColumn(column) {
  // Check if column is an integer field
  if (!isIntegerField(column)) {
    return // Don't sort non-integer fields
  }

  // Toggle sort direction if clicking the same column
  if (sortColumn.value === column) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortColumn.value = column
    sortDirection.value = 'asc'
  }

  // Perform sort
  filteredUsers.value.sort((a, b) => {
    const aValue = a[column] ?? 0
    const bValue = b[column] ?? 0

    if (sortDirection.value === 'asc') {
      return aValue - bValue
    } else {
      return bValue - aValue
    }
  })
}

/**
 * Handle logout
 */
function handleLogout() {
  authStore.logout()
  router.push('/login')
}

/**
 * Update URL query params when search query changes
 */
function updateSearchQueryInURL(query) {
  if (query.trim()) {
    router.replace({
      query: { ...route.query, search: query.trim() },
    })
  } else {
    // Remove search param if empty
    const newQuery = { ...route.query }
    delete newQuery.search
    router.replace({ query: newQuery })
  }
}

/**
 * Save view mode to localStorage
 */
function saveViewMode(mode) {
  localStorage.setItem('user_view_mode', mode)
}

// Watch search query for filtering and URL updates
watch(searchQuery, (newQuery) => {
  filterUsers()
  // Reset sort when filtering
  sortColumn.value = null
  // Update URL params
  updateSearchQueryInURL(newQuery)
})

// Watch view mode and save to localStorage
watch(viewMode, (newMode) => {
  saveViewMode(newMode)
})

// Watch route query changes (for browser back/forward navigation)
watch(
  () => route.query.search,
  (newSearch) => {
    if (searchQuery.value !== (newSearch || '')) {
      searchQuery.value = newSearch || ''
    }
  },
)

// Fetch users on component mount
onMounted(() => {
  fetchUsers()
})
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header with Search and Controls -->
      <div class="bg-white rounded-lg shadow-md p-4 mb-6">
        <div class="flex justify-between items-center gap-4">
          <h1 class="text-2xl font-bold text-gray-800">Search Users</h1>

          <!-- Right side: Search and View Toggle -->
          <div class="flex items-center gap-3">
            <!-- Compact Search Bar -->
            <div class="relative">
              <input
                id="search"
                v-model="searchQuery"
                type="text"
                class="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Search by first name..."
              />
              <svg
                class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <!-- View Toggle Buttons -->
            <div class="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                @click="viewMode = 'table'"
                :class="[
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  viewMode === 'table'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900',
                ]"
                title="Table View"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </button>
              <button
                @click="viewMode = 'card'"
                :class="[
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  viewMode === 'card'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900',
                ]"
                title="Card View"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              </button>
            </div>

            <!-- Logout Button -->
            <button
              @click="handleLogout"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <!-- Error message -->
      <div
        v-if="error"
        class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6"
      >
        {{ error }}
      </div>

      <!-- Loading state -->
      <div v-if="isLoading" class="text-center py-8">
        <p class="text-gray-600">Loading users...</p>
      </div>

      <!-- Users Display -->
      <div v-else-if="filteredUsers.length > 0" class="bg-white rounded-lg shadow-md p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-lg font-semibold text-gray-800">Users ({{ filteredUsers.length }})</h2>
        </div>

        <!-- Table View -->
        <DynamicTable
          v-if="viewMode === 'table'"
          :items="filteredUsers"
          :sortable-columns="sortableColumns"
          :sort-column="sortColumn"
          :sort-direction="sortDirection"
          @sort="sortByColumn"
        />

        <!-- Card View -->
        <UserCardView v-else :items="filteredUsers" />
      </div>

      <!-- Empty state -->
      <div
        v-else-if="!isLoading && filteredUsers.length === 0"
        class="bg-white rounded-lg shadow-md p-6 text-center"
      >
        <p class="text-gray-600">
          {{ searchQuery ? 'No users found matching your search.' : 'No users available.' }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Additional styling if needed */
</style>

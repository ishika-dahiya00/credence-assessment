<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const authStore = useAuthStore()

// Form state
const username = ref('')
const password = ref('')
const error = ref('')
const isLoading = ref(false)

/**
 * Handle login form submission
 */
async function handleLogin() {
  // Reset error
  error.value = ''

  // Validate inputs
  if (!username.value || !password.value) {
    error.value = 'Please enter both username and password'
    return
  }

  isLoading.value = true

  // Simulate API call delay
  setTimeout(() => {
    // Attempt login
    const success = authStore.login(username.value, password.value)

    if (success) {
      // Clear form
      username.value = ''
      password.value = ''
      // Redirect to search page
      router.push('/search')
    } else {
      // Show error for wrong credentials
      error.value = 'Invalid username or password'
    }

    isLoading.value = false
  }, 300)
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h1 class="text-2xl font-bold text-gray-800 mb-6 text-center">Login</h1>

      <!-- Error message -->
      <div
        v-if="error"
        class="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded"
      >
        {{ error }}
      </div>

      <!-- Login form -->
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label
            for="username"
            class="block text-sm font-medium text-gray-700 mb-1"
          >
            Username
          </label>
          <input
            id="username"
            v-model="username"
            type="text"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter username"
          />
        </div>

        <div>
          <label
            for="password"
            class="block text-sm font-medium text-gray-700 mb-1"
          >
            Password
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter password"
          />
        </div>

        <button
          type="submit"
          :disabled="isLoading"
          class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {{ isLoading ? 'Logging in...' : 'Login' }}
        </button>
      </form>

      <!-- Demo credentials hint -->
      <div class="mt-4 p-3 bg-gray-50 rounded text-sm text-gray-600">
        <p class="font-semibold mb-1">Demo Credentials:</p>
        <p>Username: <span class="font-mono">admin</span></p>
        <p>Password: <span class="font-mono">admin123</span></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Additional styling if needed */
</style>


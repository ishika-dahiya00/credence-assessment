import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

/**
 * Authentication store using Pinia
 * Manages user authentication state and token
 * Token is persisted to localStorage to survive page refreshes
 */
export const useAuthStore = defineStore('auth', () => {
  // State - initialize from localStorage if available
  const token = ref(localStorage.getItem('auth_token') || null)

  // Getters
  const isAuthenticated = computed(() => token.value !== null)

  // Watch token changes and persist to localStorage
  watch(
    token,
    (newToken) => {
      if (newToken) {
        localStorage.setItem('auth_token', newToken)
      } else {
        localStorage.removeItem('auth_token')
      }
    },
    { immediate: true },
  )

  // Actions
  /**
   * Login with username and password
   * @param {string} username - User's username
   * @param {string} password - User's password
   * @returns {Promise<boolean>} - Returns true if login successful, false otherwise
   */
  function login(username, password) {
    // Hardcoded credentials validation
    if (username === 'admin' && password === 'admin123') {
      // Generate token on successful login
      token.value = 'test-token-123'
      return true
    }
    return false
  }

  /**
   * Logout user by clearing token
   */
  function logout() {
    token.value = null
  }

  return {
    token,
    isAuthenticated,
    login,
    logout,
  }
})

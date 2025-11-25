import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/Login.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/search',
      name: 'search',
      component: () => import('@/views/SearchUsers.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/',
      redirect: '/login',
    },
  ],
})

/**
 * Route guard to protect authenticated routes
 * Redirects to /login if route requires auth and user is not authenticated
 */
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  // Check if route requires authentication
  if (to.meta.requiresAuth) {
    // If user has no token, redirect to login
    if (!authStore.isAuthenticated) {
      next({ name: 'login' })
    } else {
      // User is authenticated, allow access
      next()
    }
  } else {
    // Route doesn't require auth, allow access
    next()
  }
})

export default router

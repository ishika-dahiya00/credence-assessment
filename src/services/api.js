import axios from 'axios'
import { USER_API_FIELDS } from '@/config/apiFields'

/**
 * Axios instance configured for API calls
 */
const api = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Get users from the API with specified fields
 * Uses centralized USER_API_FIELDS configuration by default
 * @param {string[]} fieldsArray - Array of field names to select (optional, defaults to USER_API_FIELDS)
 * @returns {Promise} - Axios promise with user data
 */
export function getUsers(fieldsArray = USER_API_FIELDS) {
  // Convert array to comma-separated string for the select parameter
  const selectParam = fieldsArray.join(',')
  return api.get(`/users?select=${selectParam}`)
}

export default api

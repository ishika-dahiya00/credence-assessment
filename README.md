# Vue 3 + Vite User Search Application

A professional front-end assessment project built with Vue 3, featuring authentication, user search, dynamic table/card views, and state persistence.

## 🚀 Tech Stack

- **Vue 3** - Progressive JavaScript framework using Composition API
- **Vite** - Next-generation frontend build tool
- **Pinia** - State management for Vue with localStorage persistence
- **Vue Router** - Official router for Vue.js with route guards and query params
- **Axios** - Promise-based HTTP client for API calls
- **TailwindCSS** - Utility-first CSS framework for modern styling

## ✨ Features

### Authentication

- Login page with username/password validation
- Hardcoded credentials: `admin` / `admin123`
- Token-based authentication using Pinia store
- **Token persistence** - Survives page refreshes via localStorage
- Route guards to protect authenticated routes
- Automatic redirect to login for unauthenticated users

### User Search & Display

- **Compact search bar** with icon, positioned in header
- Search users by first name (starts with filtering)
- Real-time frontend filtering (doesn't affect API calls)
- **URL persistence** - Search query saved in URL params (`/search?search=john`)
- **View toggle** - Switch between table and card views
- **View mode persistence** - Preferred view saved in localStorage
- Integration with DummyJSON API
- Responsive card grid layout

### Dynamic Table Component

- Automatically extracts column headers from data using `Object.keys()`
- Handles dynamic fields - no hardcoded column names
- Gracefully handles null/undefined values (displays "—")
- Sortable integer columns with ASC/DESC toggle
- Click column headers to sort integer fields
- Reusable and maintainable component architecture

### Card View Component

- Responsive grid layout (1-4 columns based on screen size)
- Displays all user fields dynamically
- Clean card design with hover effects
- Automatically adapts to API field changes

### API Integration

- **Centralized field configuration** - Edit `src/config/apiFields.js` to change API fields
- Axios wrapper service for clean API calls
- Single source of truth for API field selection
- Handles API response structure changes automatically

## 📁 Project Structure

```
src/
 ├── components/
 │    ├── DynamicTable.vue      # Reusable table component with dynamic columns
 │    └── UserCardView.vue      # Card view component for user display
 ├── views/
 │    ├── Login.vue              # Authentication page
 │    └── SearchUsers.vue        # User search and display page
 ├── store/
 │    └── auth.js                # Pinia store for authentication state
 ├── router/
 │    └── index.js               # Vue Router configuration with guards
 ├── services/
 │    └── api.js                 # Axios wrapper for API calls
 ├── config/
 │    └── apiFields.js           # Centralized API field configuration
 ├── App.vue                     # Root component
 └── main.js                     # Application entry point
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (^20.19.0 || >=22.12.0)
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🔐 Authentication

### Login Credentials

- **Username:** `admin`
- **Password:** `admin123`

After successful login, you'll be redirected to the `/search` page. Your authentication state persists across page refreshes.

## 📖 Usage

1. **Login**: Navigate to the login page and enter the credentials above
2. **Search Users**: Enter a first name in the search bar to filter users in real-time
3. **Toggle Views**: Use the table/card toggle buttons to switch between view modes
4. **Sort Data**: Click on integer column headers in table view to sort (ASC/DESC toggle)
5. **Share URLs**: Search queries are saved in URL - share `/search?search=john` to share filtered results
6. **Logout**: Click the logout button to return to the login page

## 🎯 Key Implementation Details

### State Persistence

#### Authentication Token

- Stored in Pinia store with localStorage persistence
- Automatically loads on app initialization
- Survives page refreshes and browser sessions

#### Search Query

- Stored in URL query parameters (`?search=query`)
- Persists across page refreshes
- Shareable URLs with search queries
- Works with browser back/forward navigation

#### View Mode Preference

- Stored in localStorage as `user_view_mode`
- Remembers your preferred view (table/card)
- Persists across sessions

### Centralized API Configuration

To change API fields, edit **only** `src/config/apiFields.js`:

```javascript
export const USER_API_FIELDS = ['firstName', 'lastName', 'age', 'email']
```

This automatically updates:

- API calls in `services/api.js`
- Table columns in `DynamicTable.vue`
- Card fields in `UserCardView.vue`

No need to modify multiple files!

### Why Pinia Over localStorage?

I used Pinia because it provides:

1. **Reactive State Management**: Pinia offers reactive state that automatically updates all components using the store, unlike localStorage which requires manual event handling
2. **Better Scalability**: As the application grows, Pinia provides a clean structure for managing complex state with actions, getters, and modules
3. **Cleaner Separation of Logic**: Pinia stores encapsulate related state and logic, making the codebase more maintainable and testable
4. **Modern State Handling**: Pinia is the official state management solution for Vue 3, demonstrating modern best practices
5. **DevTools Integration**: Pinia integrates seamlessly with Vue DevTools for debugging

The token is persisted to localStorage for durability, but managed through Pinia for reactivity and maintainability.

### Dynamic Table Adaptability

The `DynamicTable.vue` component is designed to automatically adapt to API response changes:

- Uses `Object.keys()` to extract column headers dynamically
- No hardcoded field names - works with any data structure
- If the API changes from `?select=firstName,lastName` to `?select=firstName,lastName,age`, the table automatically includes the new `age` column
- Handles missing or null values gracefully
- Only integer fields are sortable (detected automatically)

### Route Protection

The router uses `beforeEach` guard to:

- Check if a route requires authentication (`meta.requiresAuth`)
- Redirect unauthenticated users to `/login`
- Allow authenticated users to access protected routes

## 🧪 Testing Features

### Test Dynamic Table Adaptability

1. Edit `src/config/apiFields.js`:
   ```javascript
   export const USER_API_FIELDS = ['firstName', 'lastName', 'age', 'email']
   ```
2. The table will automatically display the new columns
3. Integer columns (like `age`, `id`) will be sortable

### Test URL Persistence

1. Search for a user (e.g., "john")
2. Refresh the page
3. The search query should be restored from URL
4. The filtered results should match

### Test View Mode Persistence

1. Switch to card view
2. Refresh the page
3. Card view should be restored

## 📝 Code Quality

- Clean, professional code structure
- Comprehensive comments explaining logic
- Composition API throughout
- Reusable components
- Proper error handling
- Loading states
- Responsive design with TailwindCSS
- No unnecessary code or unused files

## 🔄 Future Enhancements

Potential improvements for production:

- Add TypeScript for type safety
- Implement proper API error handling with retry logic
- Add unit tests with Vitest
- Add E2E tests with Cypress/Playwright
- Implement proper token refresh mechanism
- Add loading skeletons
- Implement pagination for large datasets
- Add debouncing for search input
- Add keyboard shortcuts for view toggle

## 📄 License

This project is created for assessment purposes.

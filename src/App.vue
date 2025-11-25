<script setup>
// Main app component with router view
</script>

<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style>
/* Import Tailwind CSS */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Global styles */
#app {
  min-height: 100vh;
}
</style>

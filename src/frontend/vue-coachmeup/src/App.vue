<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
  <div id="app">
    <RouterView />
  </div>
</template>

<style scoped>
html, body {
  height: 100vh;
  width: 100vw;
  margin: 0 !important;
  padding: 0 !important;
}

#app {
  height: inherit;
  width: inherit;
}
</style>
<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
  import { RouterView } from 'vue-router'
  import Navbar from './components/Navbar.vue'
</script>

<template>
  <Navbar />
  <main>
    <RouterView />
  </main>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

body {
  background-color: #f4f6f8;
  margin: 0;
  font-family: sans-serif;
}

main {
  padding: 20px;
}
</style>

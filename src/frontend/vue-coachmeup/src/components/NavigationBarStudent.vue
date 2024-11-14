<!-- src/components/NavigationBar.vue -->
<template>
  <nav class="navbar">
    <button class="nav-button" @click="goToHome">
      <font-awesome-icon :icon="['fas', 'home']" /> Home
    </button>
    <button class="nav-button" @click="goToCalendar">
      <font-awesome-icon :icon="['fas', 'calendar-alt']" /> Calendar
    </button>
    <button class="nav-button" @click="goToProfile">
      <font-awesome-icon :icon="['fas', 'user']" /> Profile
    </button>
  </nav>
</template>

<script>
import { useRouter } from 'vue-router';

export default {
  setup() {
    const router = useRouter();

    const goToHome = () => router.push('/studentMain');
    const goToCalendar = () => router.push('/studentCalendar');
    const goToProfile = () => router.push('/studentProfile');

    return { goToHome, goToCalendar, goToProfile };
  }
};
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: black;
  color: white;
  padding: 10px 0;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
}

.nav-button {
  display: flex;
  align-items: center; /* Aligns icon and text */
  gap: 8px; /* Space between icon and text */
  background-color: transparent;
  color: white;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 10px 20px;
}

.nav-button:hover {
  text-decoration: underline;
}

.font-awesome-icon {
  font-size: 18px; /* Adjust icon size */
}
</style>

<!-- src/components/NavigationBar.vue -->
<template>
    <nav class="navbar">
      <button class="nav-button" @click="goToHome">Home</button>
      <button class="nav-button" @click="goToCalendar">Calendar</button>
      <button class="nav-button" @click="goToProfile">Profile</button>
    </nav>
  </template>
  
  <script>
  import { useRouter } from 'vue-router';
  
  export default {
    setup() {
      const router = useRouter();
  
      const goToHome = () => router.push('/');
      const goToCalendar = () => router.push('/calendar'); // Ensure you have this route defined
      const goToProfile = () => router.push('/profile'); // Ensure you have this route defined
  
      return { goToHome, goToCalendar, goToProfile };
    }
  };
  </script>
  
  <style scoped>
  .navbar {
    display: flex;
    justify-content: space-around; /* Distribute buttons evenly */
    align-items: center;
    background-color: black; /* Black background */
    color: white; /* White text */
    padding: 10px 0; /* Padding for top and bottom */
    position: fixed; /* Fix the navbar at the top */
    top: 0; /* Position it at the top */
    left: 0; /* Align to the left edge */
    right: 0; /* Align to the right edge */
    width: 100%; /* Full width */
    z-index: 1000; /* Ensure it appears above other content */
  }
  
  .nav-button {
    background-color: transparent; /* Transparent background */
    color: white; /* White text */
    border: none; /* No border */
    cursor: pointer; /* Pointer on hover */
    font-size: 16px; /* Font size */
    padding: 10px 20px; /* Padding around the button */
  }
  
  .nav-button:hover {
    text-decoration: underline; /* Underline on hover for visual feedback */
  }
  </style>
  
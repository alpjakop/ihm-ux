<!-- src/views/StudentMainPage.vue -->
<template>
    <div class="student-main">
      <NavigationBar />
    </div>
  </template>
  
  <script>
  import NavigationBar from '../components/NavigationBar.vue'; // Import the NavigationBar component
  
  export default {
    components: {
      NavigationBar,
    },
  };
  </script>
  
  <style scoped>
  .student-main {
    text-align: center; /* Center the content */
  }
  </style>
  
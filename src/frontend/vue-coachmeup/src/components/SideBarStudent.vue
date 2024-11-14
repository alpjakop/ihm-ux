<!-- src/components/Sidebar.vue -->
<template>
    <div class="sidebar">
      <button class="sidebar-button" @click="editProfile">Edit Profile</button>
      <button class="sidebar-button" @click="logout">Logout</button>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Sidebar-Coach',
    methods: {
      editProfile() {
        // Add your edit profile logic here
        alert('Edit Profile clicked');
      },
      logout() {
        // Add your logout logic here
        this.$router.push(`/`);
      }
    }
  };
  </script>
  
  <style scoped>
  .sidebar {
    background-color: black;
    color: white;
    width: 200px;
    display: flex;
    flex-direction: column;
    padding: 20px;
  }
  
  .sidebar-button {
    background-color: #2b2b28;
    color: white;
    border: none;
    padding: 15px;
    margin-bottom: 10px;
    cursor: pointer;
    font-size: 16px;
  }
  
  .sidebar-button:hover {
    background-color: #3a3a38;
  }
  </style>
  
<!-- src/views/CoachProfileView.vue -->
<template>
    <div class="coach-profile">
      <NavigationBar />
  
      <div class="content">
        <!-- Sidebar with Edit Profile and Logout buttons -->
        <div class="sidebar">
          <button class="sidebar-button">Edit Profile</button>
          <button class="sidebar-button">Logout</button>
        </div>
  
        <!-- Profile information area -->
        <div class="profile-info">
          <img src="@/assets/default-profile.png" alt="Profile Picture" class="profile-picture" />
          <h2 class="coach-name">Coach Name</h2>
          <p class="coach-email">email@example.com</p>
          <p class="coach-phone">+123 456 7890</p>
          <p class="coach-bio">
            This is a brief bio of the coach. It provides information about their experience, background, and areas of expertise.
          </p>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import NavigationBar from '../components/NavigationBarCoach.vue';
  
  export default {
    components: {
      NavigationBar,
    },
  };
  </script>
  
  <style scoped>
  /* Main container for the page */
  .coach-profile {
    display: flex;
    flex-direction: column;
    min-height: 100vh; /* Ensure the page takes the full viewport height */
  }
  
  /* Layout for the content section */
  .content {
    display: flex;
    flex: 1; /* Allows content to fill available space */
    margin-top: 60px; /* Offset for the fixed navbar */
  }
  
  /* Sidebar styling */
  .sidebar {
    background-color: black; /* Sidebar background */
    color: white;
    width: 200px; /* Fixed width for sidebar */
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
    background-color: #3a3a38; /* Darker shade on hover */
  }
  
  /* Profile info styling */
  .profile-info {
    flex: 1; /* Takes up remaining space */
    padding: 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    color: #333; /* Dark text for profile info */
  }
  
  .profile-picture {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    margin-bottom: 20px;
  }
  
  .coach-name {
    font-size: 24px;
    font-weight: bold;
    margin: 10px 0;
  }
  
  .coach-email,
  .coach-phone,
  .coach-bio {
    font-size: 16px;
    margin: 5px 0;
  }
  </style>
  
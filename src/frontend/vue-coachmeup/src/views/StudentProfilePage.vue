<!-- src/views/StudentProfilePage.vue -->
<template>
    <div class="student-profile">
      <!-- Student-specific Navigation Bar -->
      <NavigationBarStudent />
  
      <div class="profile-content">
        <!-- Sidebar component fixed to the left -->
        <SideBarStudent />
  
        <!-- Main content area for Student Profile -->
        <div class="photo-info">
          <!-- Student profile picture -->
          <div class="profile-picture-container">
            <img src="@/assets/student.jpg" alt="Student photo" class="student-photo" />
          </div>
  
          <!-- Student information -->
          <div class="info">
            <h2 class="student-name">Jason Kidd</h2>
            <p class="student-email"><span class="label">Email:</span> jason@kidd.com</p>
            <p class="student-phone"><span class="label">Phone:</span> +321 654 0987</p>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import NavigationBarStudent from "@/components/NavigationBarStudent.vue";
  import SideBarStudent from "@/components/SideBarStudent.vue";
  
  export default {
    name: "StudentProfilePage",
    components: {
      NavigationBarStudent,
      SideBarStudent,
    },
  };
  </script>
  
  <style scoped>
  .student-profile {
    background-color: #2b2b28;
    color: #ffffff;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100vw;
    padding-top: 60px; /* Adjust for the fixed navbar */
  }
  
  /* Main content with sidebar and student profile */
  .profile-content {
    display: flex;
    flex: 1;
  }
  
  /* Sidebar adjustments */
  .sidebar {
    position: fixed;
    top: 60px;
    left: 0;
    bottom: 0;
    width: 200px;
    background-color: #333;
    color: white;
    padding-top: 20px;
  }
  
  /* Content area next to the sidebar */
  .photo-info {
    display: flex;
    align-items: flex-start;
    gap: 40px;
    margin-left: 220px; /* Space for sidebar */
    padding: 20px;
    background-color: #2b2b28;
    width: 100%;
  }
  
  /* Student photo styling */
  .student-photo {
    width: 250px;
    height: 320px;
    object-fit: cover;
    border-radius: 10px;
  }
  
  /* Information styling */
  .info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
  }
  
  .student-name {
    font-size: 2em;
    color: #f5c45d;
    margin: 0;
    font-weight: bold;
  }
  
  .student-email,
  .student-phone {
    font-size: 1em;
    margin-top: 15px;
  }
  
  /* Label for profile fields */
  .label {
    font-weight: bold;
    color: #e3b04b;
  }
  </style>
  
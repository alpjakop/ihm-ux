<!-- src/views/CoachProfileView.vue -->
<template>
  <div class="coach-profile">
    <!-- Navigation Bar fixed to the top -->
    <NavigationBarCoach />

    <!-- Main content area below the navigation bar -->
    <div class="main-content">
      <!-- Sidebar component fixed to the left -->
      <SideBarCoach />

      <!-- Coach profile content occupying the remaining space on the right -->
      <div class="profile-container">
        <!-- Profile picture container moved to the left -->
        <div class="profile-picture-container">
          <img src="@/assets/pexels-cottonbro-6292457.jpg" alt="Profile Picture" class="profile-picture" />
        </div>

        <!-- Profile information on the right, centered name -->
        <div class="profile-info">
          <p class="coach-name">Coach Name</p>
          <p><span class="label">Email:</span> email@example.com</p>
          <p><span class="label">Phone:</span> +123 456 7890</p>
          <p><span class="label">Bio:</span> This is a brief bio of the coach, describing their experience, background, and areas of expertise.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavigationBarCoach from '../components/NavigationBarCoach.vue';
import SideBarCoach from '../components/SideBarCoach.vue';

export default {
  components: {
    NavigationBarCoach,
    SideBarCoach,
  },
};
</script>

<style scoped>
/* Wrapper for the whole page */
.coach-profile {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  height: 100vh;
  width: 100vw;
  background-color: #2b2b28;
}

/* Main content area with both sidebar and profile information */
.main-content {
  display: flex;
  flex: 1;
  margin-top: 60px; /* Adjust for the fixed navbar height */
}

/* Sidebar - pinned to the left */
.sidebar {
  position: fixed;
  top: 60px; /* Adjust for navbar height */
  left: 0;
  bottom: 0;
  width: 200px; /* Sidebar width */
  background-color: #333;
  color: white;
  padding-top: 20px;
}

/* Coach Profile container that fills the remaining space next to sidebar */
.profile-container {
  margin-left: 200px; /* Offset for the sidebar */
  padding: 20px;
  display: flex;
  flex-direction: row; /* Align profile info and picture side by side */
  flex: 1; /* Take all remaining space */
  gap: 20px; /* Space between profile info and picture */
  color: white;
}

/* Profile picture container moved to the left */
.profile-picture-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Increase the size of the profile picture (vertical rectangle) */
.profile-picture {
  width: 200px; /* Increase width */
  height: 300px; /* Increase height */
  object-fit: cover;
  border-radius: 8px;
}

/* Profile info displayed on the right */
.profile-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
  flex: 1; /* Make sure the profile info takes available space */
  margin-top: 50px; /* Push the profile info further down */
}

/* Styling for the field labels */
.label {
  font-weight: bold;
  color: #e3b04b;
  margin-right: 10px;
}

/* Center the coach name */
.coach-name {
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
}
</style>

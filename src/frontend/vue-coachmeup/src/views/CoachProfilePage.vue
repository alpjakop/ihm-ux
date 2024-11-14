<!-- src/views/CoachProfileView.vue -->
<template>
  <div class="coach-profile">
    <!-- Coach-specific Navigation Bar -->
    <NavigationBarCoach />

    <div class="profile-content">
      <!-- Sidebar component fixed to the left -->
      <SideBarCoach />

      <!-- Main content area for Coach Profile -->
      <div class="photo-info">
        <!-- Coach profile picture -->
        <div class="profile-picture-container">
          <img src="@/assets/coach1.jpg" alt="Coach photo" class="coach-photo" />
        </div>

        <!-- Coach information -->
        <div class="info">
          <h2 class="coach-name">Hermann Darling</h2>
          <h3 class="sport">TENNIS</h3>
          <p class="coach-email"><span class="label">Email:</span> hermann@darling.com</p>
          <p class="coach-phone"><span class="label">Phone:</span> +123 456 7890</p>
          <p class="coach-bio">
            <span class="label">Bio:</span> With over 29 years of experience coaching players at all levels—from beginners to competitive tournament players—I am passionate about helping athletes reach their full potential on the tennis court. I have worked with junior development programs, high school teams, adult leagues, and have also trained players competing at the USTA level.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavigationBarCoach from "@/components/NavigationBarCoach.vue";
import SideBarCoach from "@/components/SideBarCoach.vue";

export default {
  name: "CoachProfileView",
  components: {
    NavigationBarCoach,
    SideBarCoach,
  },
};
</script>

<style scoped>
.coach-profile {
  background-color: #2b2b28;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100vw;
  padding-top: 60px; /* Adjust for the fixed navbar */
}

/* Main content with sidebar and coach profile */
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

/* Coach photo styling */
.coach-photo {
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

.coach-name {
  font-size: 2em;
  color: #f5c45d;
  margin: 0;
  font-weight: bold;
}

.sport {
  font-size: 1.5em;
  color: #f5c45d;
  margin-top: 5px;
  font-weight: bold;
}

.coach-email,
.coach-phone,
.coach-bio {
  font-size: 1em;
  margin-top: 15px;
}

/* Label for profile fields */
.label {
  font-weight: bold;
  color: #e3b04b;
}
</style>

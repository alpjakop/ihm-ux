<template>
  <div class="home">
    <NavigationBarWelcome />

    <!-- Main Content Sections -->
    <div class="content-sections">
      <!-- Full-Width Welcome Image -->
      <section class="welcome-image-section">
        <img src="@/assets/welcome.jpg" alt="Welcome to CoachMeUp" class="welcome-image" />
      </section>

      <!-- For Coaches Section -->
      <section class="for-coaches-students">
        <img src="@/assets/cs-welcome.jpg" alt="Coach training an athlete" class="coach-image" />
      </section>

      <!-- Mission Section -->
      <section class="mission-section">
        <img src="@/assets/mission-welcome.jpg" alt="Group of coaches and students" class="mission-image" />
      </section>
    </div>
    <div class="button-container">
      <button class="action-button" @click="goToCoachSignIn">Coach</button>
      <button class="action-button" @click="goToStudentSignIn">Student</button>
    </div>

    <!-- Logo -->
    <img src="@/assets/coachmeup-logo.png" alt="Coach Me Up Logo" class="logo" />
  </div>
</template>

<script>
import NavigationBarWelcome from '@/components/NavigationBarWelcome.vue';
import { useRouter } from 'vue-router';

export default {
  setup() {
    const router = useRouter();
    const goToStudentSignIn = () => router.push('/studentSignIn');
    const goToCoachSignIn = () => router.push('/coachSignIn');

    return { goToStudentSignIn, goToCoachSignIn };
  },
  components: {
    NavigationBarWelcome
  }
};
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #2b2b28;
  color: #ffffff;
  width: 100vw;
  padding: 20px;
}

.logo {
  width: 500px;
  margin-bottom: 60px;
  margin-top: 40px;
}

.button-container {
  display: flex;
  gap: 20px;
  max-width: 600px;
  width: 100%;
  margin-top: 50px;
}

.action-button {
  background-color: #e3b04b;
  color: #2b2b28;
  font-size: 25px;
  font-weight: bold;
  padding: 30px 0;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  flex: 1;
  min-width: 150px;
}

.action-button:hover {
  opacity: 0.9;
}

/* Content Section Styles */
.content-sections {
  margin-top: 40px;
  max-width: 1000px;
  width: 100%;
}

/* Styles for the Welcome Image Section */
.welcome-image-section {
  margin-top: 50px;
  width: 100%; /* Full width of the viewport */
  overflow: hidden; /* Prevent any overflow issues */
}

.welcome-image {
  width: 100%; /* Make the image span the entire width */
  height: auto; /* Maintain aspect ratio */
  object-fit: cover; /* Ensure the image covers the section */
}

.for-coaches {
  width: 100%; /* Full width of the viewport */
  overflow: hidden; /* Prevent any overflow issues */
}

.coach-image {
  width: 100%; /* Make the image span the entire width */
  height: auto; /* Maintain aspect ratio */
  object-fit: cover; /* Ensure the image covers the section */
}

.mission-section {
  width: 100%; /* Full width of the viewport */
  overflow: hidden; /* Prevent any overflow issues */
}

.mission-image {
  width: 100%; /* Make the image span the entire width */
  height: auto; /* Maintain aspect ratio */
  object-fit: cover; /* Ensure the image covers the section */
}
</style>
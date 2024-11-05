<template>
  <div class="home">
    <img src="@/assets/coachmeup-logo.png" alt="Coach Me Up Logo" class="logo" />
    <div class="button-container">
      <button class="action-button" @click="goToCoachSignIn">Coach</button>
      <button class="action-button" @click="goToStudentSignIn">Student</button>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router';

export default {
  setup() {
    const router = useRouter();
    const goToStudentSignIn = () => router.push('/studentSignIn');
    const goToCoachSignIn = () => router.push('/coachSignIn');

    return { goToStudentSignIn, goToCoachSignIn };
  }
};
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  width: 100vw;
  background-color: #2b2b28; /* Background color */
}

.logo {
  width: 600px; /* Adjust as needed */
  margin-bottom: 20px; /* Space between logo and buttons */
}

.button-container {
  display: flex; /* Use flexbox for horizontal layout */
  gap: 20px; /* Space between buttons */
  width: 100%; /* Full width of the container */
  max-width: 600px; /* Adjust maximum width as needed */
}

.action-button {
  background-color: #f1d6ab; /* Button color */
  color: #000; /* Text color */
  font-size: 25px; /* Font size */
  padding: 30px 0; /* Button padding */
  border: none;
  border-radius: 5px; /* Rounded corners */
  cursor: pointer;
  flex: 1; /* Allow buttons to grow equally */
  min-width: 150px; /* Set a minimum width for buttons */
}

.action-button:hover {
  opacity: 0.9; /* Hover effect */
}
</style>

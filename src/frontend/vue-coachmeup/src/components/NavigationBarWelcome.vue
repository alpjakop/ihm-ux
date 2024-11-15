<template>
    <nav class="navbar">
      <!-- Logo -->
      <div class="navbar-logo">
        <img src="@/assets/welcomelogo.png" alt="Welcome to CoachMeUp" class="logo" />
      </div>
  
      <!-- Login Buttons -->
      <div class="navbar-buttons">
        <button class="login-button" @click="goToCoachLogin" >Coach Login</button>
        <button class="login-button" @click="goToStudentLogin">Student Login</button>
      </div>
    </nav>
  </template>
  
  <script>
  import { useRouter } from 'vue-router';
  export default {
    setup() {
    const router = useRouter();

    const goToStudentLogin = () => router.push('/studentSignIn');
    const goToCoachLogin = () => router.push('/coachSignIn');

    return { goToStudentLogin, goToCoachLogin };
  }
  };
  </script>
  
  <style scoped>
  /* Navigation bar styling */
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #e3b04b; /* Yellow background color */
    padding: 10px 0;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* Shadow for depth */
  }
  
  
  /* Button container styling */
  .navbar-buttons {
    display: flex;
    gap: 10px; /* Space between buttons */
  }

  .logo {
  height: 50px; /* Adjust height as needed */
  width: auto;
}
  
  /* Login button styling */
  .login-button {
    background-color: #2b2b28; /* Black button background */
    color: #ffffff; /* White text */
    border: none;
    border-radius: 20px; /* Rounded button */
    padding: 10px 20px;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.3s;
  }
  
  .login-button:hover {
    background-color: #333333; /* Darker shade on hover */
  }
  </style>  
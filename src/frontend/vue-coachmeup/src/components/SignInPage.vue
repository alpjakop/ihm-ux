<template>
    <div class="signin-container">
      <div class="logo-section">
        <img src="@/assets/signin-coachmeup.png" alt="CoachMeUp logo" class="logo" />
      </div>
      <div class="signin-form">
        <h3>Sign In</h3>
        <form @submit.prevent="onSubmit">
          <div class="input-group">
            <input type="text" placeholder="Enter a username" v-model="username" required />
          </div>
          <div class="input-group">
            <input type="password" placeholder="Password" v-model="password" required />
            <button type="button" @click="togglePasswordVisibility">{{ showPassword ? 'Hide' : 'Show' }}</button>
          </div>
          <button type="submit" class="signin-button">Sign In</button>
        </form>
        <p class="signup-link">
          New to CoachMeUp? <a href="/signup">Join Now</a>
        </p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        username: '',
        password: '',
        showPassword: false,
      };
    },
    methods: {
      togglePasswordVisibility() {
        this.showPassword = !this.showPassword;
      },
      onSubmit() {
        console.log('Username:', this.username);
        console.log('Password:', this.password);
        this.$router.push('/');
      },
    },
  };
  </script>
  
  <style scoped>
  html, body {
    height: 100%;
    margin: 0;
    padding: 0;
  }
  
  .signin-container {
    display:flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh; /* Ensure full height of the viewport */
    width: 100vw; /* Ensure full width of the viewport */
    background-color: #2e2e2e;
    padding: 20px;
  }
  
  .logo-section {
    text-align: center;
    margin-bottom: 20px;
  }
  
  .logo {
    width: 250px;
    height: auto;
  }
  
  .signin-form {
    background-color: #f5c45d;
    padding: 20px;
    border-radius: 10px;
    width: 100%;
    max-width: 400px; /* Restrict the max width so the form doesn't stretch too wide */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    text-align: center;
  }
  
  .input-group {
    margin-bottom: 15px;
  }
  
  input {
    width: 100%;
    padding: 10px;
    border-radius: 5px;
    border: 1px solid #ccc;
  }
  
  button {
    padding: 10px 20px;
    background-color: #2e2e2e;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
  }
  
  button:hover {
    background-color: #444;
  }
  
  .signin-button {
    width: 100%; /* Make sure the sign-in button stretches across the form */
    background-color: #333;
    color: #fff;
  }
  
  .signup-link {
    margin-top: 10px;
  }
  
  a {
    color: #333;
    text-decoration: underline;
  }
  
  a:hover {
    color: #111;
  }
  </style>
  
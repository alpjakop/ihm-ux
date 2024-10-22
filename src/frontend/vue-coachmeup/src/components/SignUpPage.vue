<template>
    <div class="signup-container">
      <div class="form-box">
        <h1>Sign Up for</h1>
        <img src="@/assets/signin-coachmeup.png" alt="CoachMeUp logo" class="logo" />
        <p class="subtitle">
          Create a free account or <a href="/signin">Sign In</a>
        </p>
  
        <form @submit.prevent="onSubmit">
          <div class="input-group">
            <label for="fullName">Full Name</label>
            <input type="text" id="fullName" v-model="fullName" placeholder="Enter your name" required />
          </div>
          <div class="input-group">
            <label for="email">Email</label>
            <input type="email" id="email" v-model="email" placeholder="Enter your mail" required />
          </div>
          <div class="input-group">
            <label for="password">Password</label>
            <input type="password" id="password" v-model="password" placeholder="Enter password" required />
            <button type="button" @click="togglePasswordVisibility">{{ showPassword ? 'Hide' : 'Show' }}</button>
          </div>
  
          <div class="checkbox-group">
            <input type="checkbox" id="newsletter" v-model="newsletter" />
            <label for="newsletter">I don't want to receive mails, updates, and promotions from CoachMeUp!</label>
          </div>
  
          <p class="terms-text">
            By creating an account, you agree to our <a href="/terms">Terms</a> and have read and acknowledge the <a href="/privacy">Global Privacy Statement</a>.
          </p>
  
          <button type="submit" class="signup-button">Sign Up</button>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        fullName: '',
        email: '',
        password: '',
        showPassword: false,
        newsletter: false
      };
    },
    methods: {
      togglePasswordVisibility() {
        this.showPassword = !this.showPassword;
      },
      onSubmit() {
        // Handle sign-up logic here
        console.log('Full Name:', this.fullName);
        console.log('Email:', this.email);
        console.log('Password:', this.password);
        console.log('Subscribed to newsletter:', !this.newsletter);
      }
    }
  };
  </script>
  
  <style scoped>

  /* General styling for the entire page */
  .signup-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-color: #2d2d2d;
    padding: 20px;
  }
  
  .form-box {
    background-color: #333;
    padding: 30px;
    border-radius: 8px;
    text-align: center;
    color: white;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    width: 100%;
    max-width: 400px;
  }

  .logo-section {
    text-align: center;
    margin-bottom: 20px;
  }
  
  .logo {
    width: 250px;
    height: auto;
  }
  
  /* Sign-up page titles */
  h1 {
    font-size: 32px;
    margin: 0;
    color: #f5c45d;
  }
  
  h2 {
    font-size: 36px;
    font-family: 'Comic Sans MS', cursive, sans-serif;
    color: #f5c45d;
    margin: 10px 0 20px;
  }
  
  /* Subtitle and link styling */
  .subtitle a {
    color: #f5c45d;
    text-decoration: none;
  }
  
  .subtitle a:hover {
    text-decoration: underline;
  }
  
  /* Input group styling */
  .input-group {
    margin-bottom: 15px;
    text-align: left;
  }
  
  .input-group label {
    display: block;
    margin-bottom: 5px;
    color: #fff;
    font-size: 14px;
  }
  
  input {
    width: 100%;
    padding: 10px;
    border-radius: 4px;
    border: 1px solid #ccc;
    font-size: 14px;
  }
  
  /* Checkbox styling */
  .checkbox-group {
    display: flex;
    align-items: center;
    text-align: left;
    margin: 15px 0;
  }
  
  .checkbox-group label {
    margin-left: 8px;
    color: #fff;
    font-size: 12px;
  }
  
  input[type="checkbox"] {
    width: 16px;
    height: 16px;
  }
  
  /* Terms and conditions text styling */
  .terms-text {
    font-size: 12px;
    color: #fff;
    margin-bottom: 20px;
  }
  
  .terms-text a {
    color: #f5c45d;
    text-decoration: none;
  }
  
  .terms-text a:hover {
    text-decoration: underline;
  }
  
  /* Sign up button styling */
  .signup-button {
    width: 100%;
    padding: 12px;
    background-color: #f5c45d;
    color: #2d2d2d;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    cursor: pointer;
    margin-top: 10px;
  }
  
  .signup-button:hover {
    background-color: #e6b856;
  }
  </style>
  
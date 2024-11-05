<template>
  <div class="signup-container">
    <h1 class="sign-up-text">Sign Up for</h1>
    <img src="@/assets/coachmeup-logo.png" alt="CoachMeUp logo" class="logo" />
    <p class="subtitle">
      <span class="subtitle-text">Create a free account or</span> <a href="/studentSignIn">Sign In</a>
    </p>

    <form @submit.prevent="onSubmit" class="signup-form">
      <div class="input-group">
        <label for="fullName">Full Name</label>
        <input type="text" id="fullName" v-model="fullName" placeholder="Enter your name" required />
      </div>
      <div class="input-group">
        <label for="email">Email</label>
        <input type="email" id="email" v-model="email" placeholder="Enter your email" required />
      </div>
      <div class="input-group">
        <label for="password">Password</label>
        <input type="password" id="password" v-model="password" placeholder="Enter your password" required />
        <button type="button" @click="togglePasswordVisibility">{{ showPassword ? 'Hide' : 'Show' }}</button>
      </div>

      <div class="checkbox-group">
        <input type="checkbox" id="newsletter" v-model="newsletter" />
        <label for="newsletter">I don't want to receive mails, updates, and promotions from CoachMeUp!</label>
      </div>

      <p class="terms-text">
        By creating an account, you agree to our <a href="/terms">Terms</a> and have read and acknowledge the <a href="/privacy">Global Privacy Statement</a>.
      </p>

      <button type="submit" class="signup-button" @click.prevent="redirectToSignIn">Sign Up</button>
    </form>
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
    },
    redirectToSignIn() {
      // Redirect to the sign-in page
      this.$router.push('/studentSignIn');
    },
  }
};
</script>

<style scoped>
/* General styling for the entire page */
.signup-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh; /* Full viewport height */
  width: 100vw;  /* Full viewport width */
  background-color: #2b2b28;
  padding: 20px;
  text-align: center; /* Center the text inside the form */
}

.logo {
  width: 400px; /* Adjust the width of the logo */
  height: auto;
  margin-bottom: 20px;
}

/* Sign-up page titles */
h1 {
  font-size: 32px;
  margin: 0;
  color: #f5c45d;
}

.sign-up-text {
  margin: 0;
  font-family: 'Arial Black', sans-serif; /* Use Arial Black */
  font-weight: bold; /* Set it to bold */
  font-size: 32px;   /* Adjust the font size as necessary */
  color: #f5c45d;    /* Optional: Set the color to match your design */
}

.subtitle-text {
  color: #ffffff; /* Set this to your desired color */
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
  width: 100%;
  max-width: 400px; /* Restrict the input field width */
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
  width: 100%;
  max-width: 400px;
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
  text-align: left;
  width: 100%;
  max-width: 400px;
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
  color: #2b2b28;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
  max-width: 400px;
}

.signup-button:hover {
  background-color: #e6b856;
}
</style>

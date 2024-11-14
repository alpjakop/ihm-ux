<!-- src/views/StudentEditProfilePage.vue -->
<template>
    <div class="student-edit-profile">
      <!-- Student-specific Navigation Bar -->
      <NavigationBarStudent />
  
      <div class="edit-profile-content">
        <!-- Sidebar component fixed to the left -->
        <SideBarStudent />
  
        <!-- Main content area for editing profile information -->
        <div class="edit-form-container">
          <h2>Edit Profile</h2>
  
          <!-- Name Input -->
          <div class="form-group">
            <label for="name" class="label">Name</label>
            <input
              type="text"
              id="name"
              v-model="name"
              class="input-field"
              placeholder="Enter your name"
            />
          </div>
  
          <!-- Email Input -->
          <div class="form-group">
            <label for="email" class="label">Email</label>
            <input
              type="email"
              id="email"
              v-model="email"
              class="input-field"
              placeholder="Enter your email"
            />
          </div>
  
          <!-- Phone Number Input -->
          <div class="form-group">
            <label for="phone" class="label">Phone Number</label>
            <input
              type="tel"
              id="phone"
              v-model="phone"
              class="input-field"
              placeholder="Enter your phone number"
            />
          </div>
  
          <!-- Save Changes Button -->
          <button class="save-button" @click="saveChanges">Save Changes</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import NavigationBarStudent from "@/components/NavigationBarStudent.vue";
  import SideBarStudent from "@/components/SideBarStudent.vue";
  
  export default {
    name: "StudentEditProfilePage",
    components: {
      NavigationBarStudent,
      SideBarStudent,
    },
    data() {
      return {
        name: "John Doe", // Initial name, replace with actual data if available
        email: "john.doe@example.com", // Initial email, replace with actual data if available
        phone: "+123 456 7890", // Initial phone number, replace with actual data if available
      };
    },
    methods: {
      saveChanges() {
        // Handle save logic here, e.g., send data to an API or store locally
        console.log("Saved:", this.name, this.email, this.phone);
        alert("Your profile has been updated!");
      },
    },
  };
  </script>
  
  <style scoped>
  .student-edit-profile {
    background-color: #2b2b28;
    color: #ffffff;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100vw;
    padding-top: 60px; /* Adjust for the fixed navbar */
  }
  
  /* Content with sidebar and form */
  .edit-profile-content {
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
  
  /* Form container to the right of sidebar */
  .edit-form-container {
    margin-left: 220px;
    padding: 20px;
    width: 100%;
    max-width: 600px;
    background-color: #2b2b28;
  }
  
  h2 {
    font-size: 1.8em;
    color: #f5c45d;
    margin-bottom: 20px;
  }
  
  /* Styling for each form group */
  .form-group {
    margin-bottom: 15px;
  }
  
  .label {
    font-weight: bold;
    color: #e3b04b;
  }
  
  .input-field {
    width: 100%;
    padding: 10px;
    margin-top: 5px;
    border-radius: 5px;
    border: 1px solid #e3b04b;
    background-color: #333;
    color: white;
  }
  
  /* Save Changes Button */
  .save-button {
    margin-top: 20px;
    padding: 10px 20px;
    background-color: #f5c45d;
    color: #2b2b28;
    font-weight: bold;
    border: none;
    border-radius: 5px;
    cursor: pointer;
  }
  
  .save-button:hover {
    background-color: #e6b856;
  }
  </style>
  
<template>
    <div class="coach-card" :class="sportClass" @click="goToProfile">
      {{ coach.name }}
    </div>
  </template>
  
  <script>
  export default {
    name: 'CoachCard',
    props: {
      coach: Object, // The coach object passed to this component
    },
    computed: {
      sportClass() {
        // Add a class based on the sport the coach is associated with
        switch (this.coach.sport) {
          case 'Basketball':
            return 'basketball';
          case 'Tennis':
            return 'tennis';
          case 'Badminton':
            return 'badminton';
          case 'Box':
            return 'box';
          default:
            return '';
        }
      },
    },
    methods: {
      goToProfile() {
        // Route to the coach's profile page
        this.$router.push(`/coachProfile${this.coach.id}`);
      },
    },
  };
  </script>
  
  <style scoped>
  .coach-card {
    padding: 20px;
    margin: 10px;
    border-radius: 10px;
    cursor: pointer;
    text-align: center;
    font-size: 18px;
    font-weight: bold;
    color: black;
  }
  
  .basketball {
    background-color: #fce38a;
  }
  
  .tennis {
    background-color: #95e1d3;
  }
  
  .badminton {
    background-color: #eaffd0;
  }
  
  .box {
    background-color: #f38181;
  }
  
  .coach-card:hover {
    opacity: 0.8;
  }
  </style>
  
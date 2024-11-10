<template>
    <div class="calendar-view">
      <!-- Navigation Bar Component -->
      <NavigationBarCoach />
  
      <!-- Calendar Component with appointments -->
      <CoachCalendar :appointments="appointments" />
    </div>
  </template>
  
  <script>
  import NavigationBarCoach from '@/components/NavigationBarCoach.vue';
  import CoachCalendar from '@/components/CoachCalendar.vue';
  
  export default {
    name: 'CalendarView',
    components: {
      NavigationBarCoach,
      CoachCalendar,
    },
    data() {
      return {
        appointments: [
          { id: 1, student: 'Student 1', date: '2024-11-10', time: '13:30' },
          { id: 2, student: 'Student 2', date: '2024-11-12', time: '12:30' },
          { id: 3, student: 'Student 3', date: '2024-11-15', time: '13:00' },
          { id: 4, student: 'Student 4', date: '2024-11-17', time: '17:30' },
          // Add more appointments as needed
        ],
      };
    },
  };
  </script>
  
  <style scoped>

  .calendar-view {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: #2b2b28; /* Background color for the whole page */
    min-height: 100vh; /* Full viewport height */
    padding: 20px;
    color: #ffffff; /* Text color to contrast with background */
    padding-top: 60px;
    height: 100vh; /* Ensures it covers the full viewport height */
    width: 100vw;
  }

  .calendar-wrapper {
  width: 100%; /* Full width */
  max-width: 1000px; /* Optional max width to control the width on large screens */
  height: calc(100vh - 60px); /* Full height minus the navbar */
  display: flex;
  align-items: center;
  justify-content: center;
}
 
  </style>
  
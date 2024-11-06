<template>
    <div class="calendar-view">
      <!-- Navigation Bar Component -->
      <NavigationBarStudent />
  
      <!-- Calendar Component with appointments -->
      <StudentCalendar :appointments="appointments" />
    </div>
  </template>
  
  <script>
  import NavigationBarStudent from '@/components/NavigationBarStudent.vue';
  import StudentCalendar from '@/components/StudentCalendar.vue';
  
  export default {
    name: 'CalendarView',
    components: {
      NavigationBarStudent,
      StudentCalendar,
    },
    data() {
      return {
        appointments: [
          { id: 1, coach: 'Coach A', student: 'Student 1', date: '2024-11-10' },
          { id: 2, coach: 'Coach B', student: 'Student 2', date: '2024-11-12' },
          { id: 3, coach: 'Coach C', student: 'Student 3', date: '2024-11-15' },
          { id: 4, coach: 'Coach D', student: 'Student 4', date: '2024-11-17' },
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
  
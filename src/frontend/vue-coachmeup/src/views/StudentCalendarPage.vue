<template>
    <div class="calendar-view">
      <!-- Navigation Bar Component -->
      <NavigationBarStudent />
  
      <!-- Calendar Component with appointments -->
      <Calendar :appointments="appointments" />
    </div>
  </template>
  
  <script>
  import NavigationBarStudent from '@/components/NavigationBarStudent.vue';
  import Calendar from '@/components/StudentCalendar.vue';
  
  export default {
    name: 'CalendarView',
    components: {
      NavigationBarStudent,
      Calendar,
    },
    data() {
      return {
        appointments: [
          { coach: 'Coach A', student: 'Student 1', date: '2024-11-10 10:00' },
          { coach: 'Coach B', student: 'Student 2', date: '2024-11-12 14:00' },
          { coach: 'Coach C', student: 'Student 3', date: '2024-11-15 09:00' },
          { coach: 'Coach D', student: 'Student 4', date: '2024-11-17 16:00' },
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
    background-color: #2b2b28;
    min-height: 100vh;
    padding: 20px;
  }
  </style>
  
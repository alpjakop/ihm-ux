<template>
  <div class="calendar-view">
    <!-- Navigation Bar Component -->
    <NavigationBarCoach />

    <!-- Calendar Component -->
    <div class="calendar-container">
      <CoachCalendar :appointments="appointments" />
    </div>
  </div>
</template>

<script>
import NavigationBarCoach from "@/components/NavigationBarCoach.vue";
import CoachCalendar from "@/components/CoachCalendar.vue";

export default {
  name: "CalendarView",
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
  background-color: #2b2b28; /* Matches the background color to avoid white spaces */
  min-height: 100vh;
  width: 100vw;
  padding: 0;
  margin: 40px;
}

.calendar-container {
  width: 100%; /* Make the calendar container span full width */
  max-width: 1200px; /* Optional max-width to limit size on large screens */
  padding: 20px; /* Optional padding around calendar */
  box-sizing: border-box; /* Ensures padding doesn’t affect width */
  display: flex;
  justify-content: center;
}
</style>

  

  
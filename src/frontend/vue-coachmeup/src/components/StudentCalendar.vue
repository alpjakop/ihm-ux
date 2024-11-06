<template>
    <div class="calendar-wrapper">
      <vue-cal
        :events="formattedEvents"
        default-view="month"
        time-from="08:00"
        time-to="20:00"
        :on-event-click="onEventClick"
      />
    </div>
  </template>
  
  <script>
  // Import Vue Cal if you installed it
  import VueCal from 'vue-cal';
  import 'vue-cal/dist/vuecal.css';
  
  export default {
    name: 'Student-Calendar',
    components: {
      VueCal,
    },
    props: {
      appointments: {
        type: Array,
        default: () => [],
      },
    },
    computed: {
      formattedEvents() {
        // Format the appointments to be compatible with the calendar component
        return this.appointments.map(appointment => ({
          title: `${appointment.coach} - ${appointment.student}`,
          start: appointment.date,
          end: appointment.date,
        }));
      },
    },
    methods: {
      onEventClick(event) {
        alert(`Appointment with ${event.title}`);
      },
    },
  };
  </script>
  
  <style scoped>
  .calendar-wrapper {
    padding: 20px;
    background-color: #2b2b28;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
  </style>
  
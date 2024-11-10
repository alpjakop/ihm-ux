<template>
    <div class="calendar-wrapper">
      <!-- Expanded Month Calendar with Events -->
      <VCalendar
        expanded
        :rows="2"
        :attributes="eventAttributes"
      />
    </div>
  </template>
  
  <script>
  export default {
    name: 'CoachCalendar',
    props: {
      appointments: {
        type: Array,
        default: () => [],
      },
    },
    computed: {
      eventAttributes() {
        // Map appointments to VCalendar attributes format
        return this.appointments.map((appointment) => ({
          key: appointment.id,
          dates: new Date(appointment.date), // Date of the event
          dot: true, // Show a dot on the date
          highlight: {
            style: {
              backgroundColor: '#fbbd08', 
            },
          },
          popover: {
            label: `Training with ${appointment.student} at ${appointment.time}`,
          },
        }));
      },
    },
  };
  </script>
  
  <style scoped>
  .calendar-wrapper {
    width: 100%; /* Full width */
    padding: 20px;
    height: 500px;
    background-color: #2b2b28;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
  </style>
  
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
    name: 'StudentCalendar',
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
              backgroundColor: '#fbbd08', // Light red color for events
            },
          },
          popover: {
            label: `${appointment.coach} with ${appointment.student}`,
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
    background-color: #2b2b28;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
  </style>
  
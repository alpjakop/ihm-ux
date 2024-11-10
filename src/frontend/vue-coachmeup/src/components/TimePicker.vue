<template>
    <Datepicker
      v-model="selectedDate"
      :is24hr="true"
      :format="customFormat"
      :disableTime="false"
      :minDate="new Date()"
    />
  </template>
  
  <script>
  import Datepicker from '@vuepic/vue-datepicker';
  import '@vuepic/vue-datepicker/dist/main.css';
  
  export default {
    name: 'TimePicker',
    components: { Datepicker },
    props: {
      modelValue: {
        type: Date,
        default: () => new Date(),
      },
    },
    data() {
      return {
        selectedDate: this.modelValue,
      };
    },
    watch: {
      selectedDate(newVal) {
        this.$emit('update:modelValue', newVal);
      },
    },
    computed: {
      customFormat() {
        return date => date.toLocaleString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      },
    },
  };
  </script>
  
  <style scoped>
  /* Optional styling for the Datepicker */
  .vue-datepicker {
    background-color: #2b2b28;
    color: #ffffff;
    border-radius: 5px;
    padding: 10px;
  }
  </style>
  
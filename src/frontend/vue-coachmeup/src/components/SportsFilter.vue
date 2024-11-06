<template>
    <div class="sports-filter">
      <button
        v-for="sport in sports"
        :key="sport.name"
        :class="sport.class"
        @click="selectSport(sport.name)"
      >
        {{ sport.name }}
      </button>
    </div>
  </template>
  
  <script>
  export default {
    name: 'SportsFilter',
    props: {
      selectedSport: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        sports: [
          { name: 'Basketball', class: 'basketball-button' },
          { name: 'Tennis', class: 'tennis-button' },
          { name: 'Badminton', class: 'badminton-button' },
          { name: 'Box', class: 'box-button' },
        ],
      };
    },
    methods: {
      selectSport(sport) {
        this.$emit('sport-selected', sport); // Emit the selected sport to the parent
      },
    },
  };
  </script>
  
  <style scoped>
  .sports-filter {
    display: flex;
    justify-content: center;
    margin: 20px 0;
  }
  
  button {
    padding: 10px 20px;
    margin: 0 10px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    font-weight: bold;
  }
  
  .basketball-button {
    background-color: #fce38a;
  }
  
  .tennis-button {
    background-color: #95e1d3;
  }
  
  .badminton-button {
    background-color: #eaffd0;
  }
  
  .box-button {
    background-color: #f38181;
  }
  
  button:hover {
    opacity: 0.8;
  }
  </style>
  
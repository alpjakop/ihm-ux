<template>
  <div class="sports-filter-container">
    <span class="filter-label">FILTER BY SPORT:</span>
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
/* Container for the entire filter section */
.sports-filter-container {
  display: flex;
  align-items: center; /* Align label and buttons vertically */
  padding: 10px 20px;
  margin: 20px auto;
  border: 2px solid #2b2b28; /* Light gray border for the box */
  border-radius: 15px; /* Rounded edges */
  background-color: #22221f; /* Matches your main page background */
  width: fit-content; /* Adjust to fit the content */
  gap: 6px; /* Space between label and buttons */
}

/* Text label next to the buttons */
.filter-label {
  font-size: 14px; /* Smaller font size */
  font-weight: bold;
  color: #ece1cd; /* Label text color */
  margin-right: 10px; /* Add space between label and buttons */
}

/* Flexbox container for the buttons */
.sports-filter {
  display: flex;
  gap: 10px; /* Space between buttons */
}

/* Button styles */
button {
  padding: 10px 20px;
  border: none;
  border-radius: 5px; /* Rounded edges for buttons */
  cursor: pointer;
  font-size: 14px; /* Adjust button font size */
  font-weight: bold;
  transition: transform 0.2s, opacity 0.2s;
}

/* Individual button colors */
.basketball-button {
  background-color: #ef9c53; /* Basketball color */
}

.tennis-button {
  background-color: #fce38a; /* Tennis color */
}

.badminton-button {
  background-color: #eaffd0; /* Badminton color */
}

.box-button {
  background-color: #f38181; /* Box color */
}

/* Hover effect for buttons */
button:hover {
  opacity: 0.8;
  transform: scale(1.05); /* Slightly enlarges button on hover */
}
</style>

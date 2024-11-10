<template>
  <div class="main-page">
    <!-- Navigation Bar Component -->
    <NavigationBarStudent />

    <!-- Sports Filter Component -->
    <SportsFilter @sport-selected="filterBySport" :selectedSport="selectedSport" />

    <!-- Display Coach Cards -->
    <div class="coach-grid">
      <CoachCard
        v-for="coach in filteredCoaches"
        :key="coach.id"
        :coach="coach"
      />
    </div>
  </div>
</template>

<script>
import NavigationBarStudent from '@/components/NavigationBarStudent.vue';
import SportsFilter from '@/components/SportsFilter.vue';
import CoachCard from '@/components/CoachCard.vue';

export default {
  name: 'MainPage',
  components: {
    NavigationBarStudent,
    SportsFilter,
    CoachCard,
  },
  data() {
    return {
      selectedSport: '', // Current selected sport
      coaches: [
        { id: 1, name: 'Hermann Darling', sport: 'Tennis' },
        { id: 2, name: 'Helen Grosser', sport: 'Basketball' },
        { id: 3, name: 'Jo Harvey', sport: 'Box' },
        { id: 4, name: 'Robert Henderson', sport: 'Box' },
        { id: 5, name: 'Jorge Daniel', sport: 'Tennis' },
        { id: 6, name: 'Selena Roach', sport: 'Basketball' },
        { id: 7, name: 'Alicia Reynolds', sport: 'Tennis' },
        { id: 8, name: 'Aden Bennett', sport: 'Tennis' },
        { id: 9, name: 'Graham Peck', sport: 'Badminton' },
        // Add more coaches here...
      ],
    };
  },
  computed: {
    filteredCoaches() {
      // If no sport is selected, show all coaches. Otherwise, filter by selected sport.
      if (!this.selectedSport) {
        return this.coaches;
      }
      return this.coaches.filter(coach => coach.sport === this.selectedSport);
    },
  },
  methods: {
    filterBySport(sport) {
      // Toggle the selected sport filter
      this.selectedSport = this.selectedSport === sport ? '' : sport;
    },
  },
};
</script>

<style scoped>
/* Set a background color for the page */
.main-page {
  background-color: #2b2b28; /* Matches your screenshot background */
  padding: 20px;
  padding-top: 60px;
  height: 100vh; /* Ensures it covers the full viewport height */
  width: 100vw;
}

/* Coach grid layout for the cards */
.coach-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px; /* Adds space between the coach cards */
  margin-top: 20px;
}

/* Coach card styles, update to match the visual appearance */
.coach-card {
  width: 150px;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  color: black;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s;
}

/* Add hover effect for coach cards */
.coach-card:hover {
  transform: translateY(-5px);
}

/* Different colors for each sport */
.basketball {
  background-color: #fce38a; /* Light blue for Basketball */
}

.tennis {
  background-color: #95e1d3; /* Light yellow for Tennis */
}

.badminton {
  background-color: #eaffd0; /* Light green for Badminton */
}

.box {
  background-color: #f38181; /* Light red for Box */
}

/* Styling for the sports filter buttons */
.sports-filter {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.sports-filter button {
  padding: 10px 20px;
  border-radius: 5px;
  border: none;
  font-size: 16px;
  cursor: pointer;
  font-weight: bold;
}

/* Style for different sport filter buttons */
.basketball-button {
  background-color: #fbbd08;
}

.tennis-button {
  background-color: #00cec9;
}

.badminton-button {
  background-color: #81ecec;
}

.box-button {
  background-color: #ff7675;
}

/* General hover effect for filter buttons */
.sports-filter button:hover {
  opacity: 0.8;
}
</style>

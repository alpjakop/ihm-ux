<template>
  <div class="main-page">
    <!-- Navigation Bar Component -->
    <NavigationBarStudent />
    
    <!-- Top Images Section -->
    <div class="top-images-section">
      <img src="@/assets/topphoto1.jpg" alt="Image 1" class="top-image" />
      <img src="@/assets/find-coach.jpg" alt="Image 2" class="top-image-main" />
      <img src="@/assets/topphoto2.jpg" alt="Image 3" class="top-image" />
    </div>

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
        { id: 1, name: 'Hermann Darling', sport: 'Tennis', photo: '@/assets/coach1.jpg' },
        { id: 2, name: 'Helen Grosser', sport: 'Basketball', photo:'/assets/coach2.jpg' },
        { id: 3, name: 'Jo Harvey', sport: 'Box' },
        { id: 4, name: 'Robert Henderson', sport: 'Box' },
        { id: 5, name: 'Jorge Daniel', sport: 'Tennis' },
        { id: 6, name: 'Selena Roach', sport: 'Basketball' },
        { id: 7, name: 'Alicia Reynolds', sport: 'Tennis' },
        { id: 8, name: 'Aden Bennett', sport: 'Tennis' },
        { id: 9, name: 'Graham Peck', sport: 'Badminton' },
        { id: 10, name: 'Carl Henderson', sport: 'Badminton' },
        { id: 11, name: 'Emily Beckett', sport: 'Box' },
        { id: 12, name: 'Patrick Santiago', sport: 'Basketball' },
        { id: 13, name: 'Jay Blink', sport: 'Tennis' },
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
  padding: 0px;
  padding-top: 50px;
  width: 100vw;
  padding-bottom: 100px;
}

/* Styles for the top images section */
.top-images-section {
  display: flex; /* Use flexbox for horizontal layout */
  width: 100%; /* Full width of the viewport */
  height: 250px; /* Set a height for the section */
  overflow: hidden; /* Prevent overflow issues */
  padding-bottom: 20px;
  padding-top: 60px;
}

.top-image {
  flex: 1; /* Make each image take up equal space */
  width: 18%; /* Ensure the images fill their flex container */
  height: 100%; /* Make the images fill the height of the section */
  object-fit: cover; /* Ensure images cover their area without distortion */
}

.top-image-main {
  flex: 1; /* Make each image take up equal space */
  width: 100%; /* Ensure the images fill their flex container */
  height: 100%; /* Make the images fill the height of the section */
  object-fit: cover; /* Ensure images cover their area without distortion */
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
  width: 170px;
  height: 220px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  color: rgb(237, 226, 205);
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s;
  background: url(${this.coach.photo});
}

/* Add hover effect for coach cards */
.coach-card:hover {
  transform: translateY(-5px);
}

/* Different colors for each sport */
.basketball {
  background-image: url('@/assets/basketball.jpg');
  background-size: cover;
}

.tennis {
  background: url('@/assets/tennis.jpg');
  background-size: cover;
}

.badminton {
  background: url('@/assets/badminton.jpg');
  background-size: cover;
}
.box {
  background: url('@/assets/box.jpg');
  background-size: cover;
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

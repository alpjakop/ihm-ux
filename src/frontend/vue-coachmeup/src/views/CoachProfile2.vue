<template>
  <div class="coach-profile">
    <NavigationBarStudent />

    <div class="profile-content">
      <!-- Photo and Info Container -->
      <div class="photo-info">
        <img src="@/assets/coach2.jpg" alt="Coach photo" class="coach-photo" />

        <div class="info">
          <h2>Helen Grosser</h2>
          <p class="description">
            I have over 18 years of experience in coaching basketball at various levels, including youth leagues, high school varsity, and college-level programs. My passion lies in developing players’ fundamental skills, enhancing their basketball IQ, and empowering them to become leaders on and off the court. I’ve worked with both male and female athletes and have been particularly focused on creating a supportive environment for female athletes to excel.
          </p>
          <div class="ratings">
            <span v-for="n in 5" :key="n" class="star">⭐</span>
          </div>
          <!-- Appointment Section -->
          <div class="appointment-section">
            <h3>Pick a Date</h3>
            <TimePicker v-model="selectedDate" />
            <button
              class="confirm-button"
              :disabled="!isDateSelected"
              @click="openConfirmationModal"
            >
              Let's Go!
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <ConfirmationModal :isVisible="isModalVisible" @close="isModalVisible = false" />
  </div>
</template>

<script>
import NavigationBarStudent from "@/components/NavigationBarStudent.vue";
import TimePicker from "@/components/TimePicker.vue";
import ConfirmationModal from "@/components/ConfirmationModal.vue";

export default {
  name: "CoachProfile",
  components: {
    NavigationBarStudent,
    TimePicker,
    ConfirmationModal,
  },
  data() {
    return {
      selectedDate: null,
      isModalVisible: false,
    };
  },
  computed: {
    // Computed property that checks if a date is selected
    isDateSelected() {
      return this.selectedDate !== null;
    },
  },
  methods: {
    openConfirmationModal() {
      this.isModalVisible = true;
    },
  },
};
</script>

<style scoped>
.coach-profile {
  background-color: #2b2b28;
  color: #ffffff;
  padding: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  width: 100vw;
  padding-top: 160px;
}

.profile-content {
  max-width: 900px;
  width: 100%;
  padding: 20px;
}

/* Flex layout for photo and info */
.photo-info {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.coach-photo {
  width: 250px;
  height: auto;
  border-radius: 10px;
}

/* Info section next to the photo */
.info {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

h2 {
  font-size: 2em;
  color: #f5c45d; /* Gold color */
  margin: 0;
  font-weight: bold;
}

h3 {
  color: #f5c45d; /* Gold color */
  font-weight: bold;
}

/* Description styling */
.description {
  font-size: 1em;
  line-height: 1.6;
  margin: 10px 0;
}

/* Ratings */
.ratings {
  margin-top: 10px;
}

.star {
  color: #ffd700;
  font-size: 1.5em;
}

/* Appointment section positioned below photo and info */
.appointment-section {
  margin-top: 20px;
}

.confirm-button {
  margin-top: 15px;
  padding: 10px 20px;
  background-color: #f5c45d;
  color: #2b2b28;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.confirm-button:disabled {
  background-color: #b8b8b8; /* Greyed out background for disabled state */
  cursor: not-allowed;
}

.confirm-button:hover:enabled {
  background-color: #e6b856;
}
</style>

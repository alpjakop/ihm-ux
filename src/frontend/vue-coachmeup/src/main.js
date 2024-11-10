import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Import VCalendar and its styles
import { setupCalendar, Calendar, DatePicker } from 'v-calendar';
import 'v-calendar/style.css';

// Import VueDatePicker and its styles
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css'

const app = createApp(App)

app.use(setupCalendar, {
    firstDayOfWeek: 2, // Set Monday as the first day of the week (optional)
  });
  
// Register VCalendar components globally
app.component('VCalendar', Calendar);
app.component('VDatePicker', DatePicker);
  
app.component('VueDatePicker', VueDatePicker);

app.use(router)

app.mount('#app')

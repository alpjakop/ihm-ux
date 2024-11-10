import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import StudentSignInPage from '@/views/StudentSignInPage.vue'
import StudentSignUpPage from '@/views/StudentSignUpPage.vue'
import CoachSignInPage from '@/views/CoachSignInPage.vue'
import CoachSignUpPage from '@/views/CoachSignUpPage.vue'
import StudentMainPage from '@/views/StudentMainPage.vue'
import CoachProfilePage from '@/views/CoachProfilePage.vue'
import StudentCalendarPage from '@/views/StudentCalendarPage.vue'
import CoachProfile1 from '@/views/CoachProfile1.vue'
import CoachProfile2 from '@/views/CoachProfile2.vue'
import CoachMainPage from '@/views/CoachMainPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue')
    },
    {
      path: '/studentSignIn',
      name: 'studentSignIn',
      component: StudentSignInPage
    },
    {
      path: '/studentSignUp',
      name: 'studentSignUp',
      component: StudentSignUpPage
    },
    {
      path: '/coachSignIn',
      name: 'coachSignIn',
      component: CoachSignInPage
    },
    {
      path: '/coachSignUp',
      name: 'coachSignUp',
      component: CoachSignUpPage
    },
    {
      path: '/studentMain',
      name: 'studentMain',
      component: StudentMainPage
    },
    {
      path: '/coachMain',
      name: 'coachMain',
      component: CoachMainPage
    },
    {
      path: '/coachProfile',
      name: 'coachProfile',
      component: CoachProfilePage
    },
    {
      path: '/studentCalendar',
      name: 'studentCalendar',
      component: StudentCalendarPage
    },
    {
      path: '/coachProfile1',
      name: 'coachProfile1',
      component: CoachProfile1
    },
    {
      path: '/coachProfile2',
      name: 'coachProfile2',
      component: CoachProfile2
    }
  ]
})

export default router;

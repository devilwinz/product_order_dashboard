import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue' // Replace with an existing component

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView }
  ]
})

export default router
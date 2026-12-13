import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue' // Replace with an existing component
import ProductionOrderView from '../views/ProductionOrderView.vue' // Replace with an existing component

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/production-order', name: 'production-order', component: ProductionOrderView }
  ]
})

export default router
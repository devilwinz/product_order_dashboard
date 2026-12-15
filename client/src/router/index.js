import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductionOrderView from '../views/ProductionOrderView.vue'
import RegisterView from '../views/RegisterView.vue'
import LoginView from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { 
      path: '/', 
      name: 'home', 
      component: HomeView,
      meta: { guestOnly: true }
    },
    { 
      path: '/production-order', 
      name: 'production-order', 
      component: ProductionOrderView,
      meta: { requiresAuth: true }
    },
    { 
      path: '/register', 
      name: 'register', 
      component: RegisterView,
      meta: { guestOnly: true }
    },
    { 
      path: '/login', 
      name: 'login', 
      component: LoginView,
      meta: { guestOnly: true }
    }
  ]
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');

  if (to.meta.requiresAuth && !token) {
    // Not logged in -> send to login
    return '/login';
  } else if (to.meta.guestOnly && token) {
    // Already logged in -> skip login/register
    return '/production-order';
  } else {
    next();
  }
});

export default router
import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../firebase/config'
import { onAuthStateChanged } from 'firebase/auth'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import FavoritosView from '../views/FavoritosView.vue' // Asegúrate de tener este archivo

const routes = [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/home',
    name: 'home',
    component: HomeView
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { hideForAuth: true }
  },
  {
    path: '/favoritos',
    name: 'favoritos',
    component: FavoritosView,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Función para obtener el usuario actual de forma asíncrona
const getCurrentUser = () => {
  return new Promise((resolve, reject) => {
    const removeListener = onAuthStateChanged(
      auth,
      (user) => {
        removeListener();
        resolve(user);
      },
      reject
    );
  });
};

// Guardián de navegación
router.beforeEach(async (to, from, next) => {
  const user = await getCurrentUser();
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const hideForAuth = to.matched.some(record => record.meta.hideForAuth);

  if (requiresAuth && !user) {
    next({ name: 'login' });
  } else if (hideForAuth && user) {
    next({ name: 'favoritos' });
  } else {
    next();
  }
});

export default router

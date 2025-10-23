import { createRouter, createWebHistory } from 'vue-router';

import HomeView from '../views/HomeView.vue';
import AddMovieView from '../views/AddMovieView.vue';
import AboutView from '../views/AboutView.vue'; 


const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/add',
    name: 'AddMovie',
    component: AddMovieView
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView
  }
];


const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;

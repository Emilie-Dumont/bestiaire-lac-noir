import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'bestiaire',
    component: () => import('../views/BestiaryView.vue'),
  },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'bestiaire',
    component: () => import('../views/BestiaryView.vue'),
  },
  {
    path: '/invoquer',
    name: 'invocation',
    component: () => import('../views/InvocationView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'introuvable',
    component: () => import('../views/NotFoundView.vue'),
  },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})

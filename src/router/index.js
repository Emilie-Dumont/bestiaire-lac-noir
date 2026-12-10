import { createRouter, createWebHashHistory } from 'vue-router'
// Chaque vue est chargée à la demande (lazy loading) : () => import(...)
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
// Mode hash (adresses avec #) : fonctionne sur un hébergement statique, même au rechargement

export default createRouter({
  history: createWebHashHistory(),
  routes,
})

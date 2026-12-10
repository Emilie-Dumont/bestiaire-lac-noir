<script setup>
import { useCreaturesStore } from './stores/creatures'
// Le store sert ici uniquement au compteur de favoris dans la barre de navigation
const store = useCreaturesStore()
</script>

<template>
  <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
      <RouterLink to="/" class="block">
        <span class="block font-display text-sm tracking-[0.4em] text-algue"
          >UNE SÉANCE DE MINUIT</span
        >
        <span class="poster-title block font-title text-4xl text-ocre sm:text-5xl"
          >Le Bestiaire du Lac Noir</span
        >
      </RouterLink>
      <!-- Barre de navigation, visible sur les deux écrans.
           exact-active-class souligne uniquement le lien de la page courante. -->
      <nav class="flex gap-6 font-display text-xl tracking-widest">
        <RouterLink to="/" exact-active-class="text-ocre underline underline-offset-8"
          >Bestiaire <span class="text-ocre">♥ {{ store.favoritesCount }}</span></RouterLink
        >
        <RouterLink to="/invoquer" exact-active-class="text-ocre underline underline-offset-8"
          >Invoquer</RouterLink
        >
      </nav>
    </div>
  </header>
  <!--v-slot="{ Component }" récupère le composant actuel, que <component :is="Component" /> affiche. Il faut passer par là parce que <Transition> doit envelopper le composant lui-même et pas le RouterView.-->
  <main class="mx-auto max-w-6xl px-4 py-10">
    <!-- RouterView affiche la vue de la route courante.
         Transition l'anime ; out-in : l'ancienne page sort avant que la nouvelle entre. -->
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
</template>

<style>
/* Classes cherchées par <Transition name="page"> : le préfixe "page" vient du name */
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}
/* État de départ à l'entrée et d'arrivée à la sortie : transparent et décalé */
.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>

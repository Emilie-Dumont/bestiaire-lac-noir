<script setup>
import { useCreaturesStore } from './stores/creatures'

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

  <main class="mx-auto max-w-6xl px-4 py-10">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>

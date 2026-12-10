<script setup>
import CreaturesList from '../components/CreaturesList.vue'
import FavoritesAside from '../components/FavoritesAside.vue'
</script>

<template>
  <!-- Écran 1 : la vue ne fait qu'assembler les deux composants, sans logique -->
  <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
    <CreaturesList />

    <!-- Résumé des favoris -->
    <FavoritesAside />
  </section>
</template>

<script setup>
import { useCreaturesStore } from '../stores/creatures'
// Aucune logique propre : tout vient du store (favoris et totaux déjà calculés)
const store = useCreaturesStore()
</script>

<template>
  <aside class="relative h-fit border-y-4 border-abysse bg-abysse/80 px-9 py-5 lg:sticky lg:top-6">
    <div class="film absolute inset-y-0 left-0 w-6" aria-hidden="true"></div>
    <div class="film absolute inset-y-0 right-0 w-6" aria-hidden="true"></div>

    <p class="font-display text-sm tracking-[0.4em] text-algue">SÉANCE DE MINUIT</p>
    <h2 class="font-title text-3xl text-ocre">Mes favoris</h2>
    <hr class="my-4 border-papier/20" />
    <!-- Liste des favoris si au moins un, sinon message encourageant (v-else plus bas) -->
    <ul v-if="store.favorites.length > 0" class="space-y-3">
      <li
        v-for="creature in store.favorites"
        :key="creature.id"
        class="flex items-center justify-between gap-2"
      >
        <div>
          <p class="font-display text-xl leading-5 text-ocre">{{ creature.nom }}</p>
          <p class="text-base text-papier/70">♥ {{ creature.pv }} · ♠ {{ creature.attaque }}</p>
        </div>
        <!-- La créature est déjà favorite : toggleFavorite la retire -->
        <button
          type="button"
          :aria-label="`Retirer ${creature.nom} des favoris`"
          @click="store.toggleFavorite(creature.id)"
          class="border border-papier/40 px-2 text-papier/70 hover:border-sang hover:text-sang"
        >
          ✕
        </button>
      </li>
    </ul>

    <p v-else class="text-papier/70">
      Aucun favori pour l'instant. Qui oses-tu inviter à la séance ?
    </p>

    <dl class="mt-6 space-y-2 border-t-2 border-papier/20 pt-4">
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>FAVORIS</dt>
        <dd class="text-ocre">{{ store.favoritesCount }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>PV TOTAUX</dt>
        <dd class="text-ocre">{{ store.totalHp }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE TOTALE</dt>
        <dd class="text-ocre">{{ store.totalAttack }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE MOYENNE</dt>
        <dd class="text-ocre">{{ store.averageAttack.toFixed(1) }}</dd>
      </div>
    </dl>
  </aside>
</template>

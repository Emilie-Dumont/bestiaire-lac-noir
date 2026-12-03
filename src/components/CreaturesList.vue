<script setup>
import { useCreaturesStore } from '../stores/creatures'
import CreatureCard from './CreatureCard.vue'

const store = useCreaturesStore()
</script>

<template>
      <div class="lg:col-span-2">
          <div class="mb-8 flex items-end justify-between">
            <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
            <p class="font-display text-xl tracking-widest text-algue">
              {{ store.creatures.length }} créatures à l'affiche
            </p>
          </div>

          <div class="grid gap-8 sm:grid-cols-2">
            <CreatureCard
              v-for="creature in store.creatures"
              :key="creature.id"
              :creature="creature"
            />
          </div>
        </div>
</template>


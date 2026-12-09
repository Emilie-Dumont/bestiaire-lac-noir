<script setup>
import { ref, computed } from 'vue'
import { useCreaturesStore } from '../stores/creatures'
import CreatureCard from './CreatureCard.vue'

const store = useCreaturesStore()

const types = ['Tous', 'Lac', 'Marais', 'Spectre', 'Bête', 'Savant']
const typeChoisi = ref('Tous')

const creaturesAffichees = computed(() =>
  typeChoisi.value === 'Tous'
    ? store.creatures
    : store.creatures.filter((c) => c.type === typeChoisi.value)
)
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ creaturesAffichees.length }} {{ creaturesAffichees.length > 1 ? 'créatures' : 'créature' }} à l'affiche
      </p>
    </div>

    <div class="mb-6 flex items-center gap-3">
      <label for="filtre-type" class="font-display text-xl tracking-widest text-papier/70">Filtrer par type</label>
      <select id="filtre-type" v-model="typeChoisi"
        class="border-2 border-papier/50 bg-abysse px-2 py-1 font-display text-lg tracking-widest text-papier focus:border-ocre focus:outline-none">
        <option v-for="type in types" :key="type">{{ type }}</option>
      </select>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      <CreatureCard v-for="creature in creaturesAffichees" :key="creature.id" :creature="creature" />
    </div>

    <p v-if="creaturesAffichees.length === 0" class="font-display text-xl tracking-widest text-papier/70">
      Aucune créature de ce type.
    </p>
  </div>
</template>
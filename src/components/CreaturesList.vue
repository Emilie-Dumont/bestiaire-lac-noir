<script setup>
import { ref, computed } from 'vue'
import { useCreaturesStore } from '../stores/creatures'
import CreatureCard from './CreatureCard.vue'
import { TYPES } from '../data/types'

const store = useCreaturesStore()

const types = ['Tous', ...TYPES]
const typeChoisi = ref('Tous')

const tris = ["Ordre d'invocation", 'Attaque', 'PV', 'Nom']
const triChoisi = ref("Ordre d'invocation")

const creaturesFiltrees = computed(() =>
  typeChoisi.value === 'Tous'
    ? store.creatures
    : store.creatures.filter((c) => c.type === typeChoisi.value),
)

const creaturesAffichees = computed(() => {
  const liste = [...creaturesFiltrees.value]
  if (triChoisi.value === 'Attaque') liste.sort((a, b) => b.attaque - a.attaque)
  else if (triChoisi.value === 'PV') liste.sort((a, b) => b.pv - a.pv)
  else if (triChoisi.value === 'Nom') liste.sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
  return liste
})
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ creaturesAffichees.length }}
        {{ creaturesAffichees.length > 1 ? 'créatures' : 'créature' }} à l'affiche
      </p>
    </div>

    <div class="mb-6 flex flex-wrap items-center gap-x-6 gap-y-3">
      <div class="flex items-center gap-3">
        <label for="filtre-type" class="font-display text-xl tracking-widest text-papier/70"
          >Filtrer par type</label
        >
        <select
          id="filtre-type"
          v-model="typeChoisi"
          class="border-2 border-papier/50 bg-abysse px-2 py-1 font-display text-lg tracking-widest text-papier focus:border-ocre focus:outline-none"
        >
          <option v-for="type in types" :key="type">{{ type }}</option>
        </select>
      </div>
      <div class="flex items-center gap-3">
        <label for="tri" class="font-display text-xl tracking-widest text-papier/70"
          >Trier par</label
        >
        <select
          id="tri"
          v-model="triChoisi"
          class="border-2 border-papier/50 bg-abysse px-2 py-1 font-display text-lg tracking-widest text-papier focus:border-ocre focus:outline-none"
        >
          <option v-for="tri in tris" :key="tri">{{ tri }}</option>
        </select>
      </div>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      <CreatureCard
        v-for="creature in creaturesAffichees"
        :key="creature.id"
        :creature="creature"
      />
    </div>

    <p
      v-if="store.creatures.length === 0"
      class="font-display text-xl tracking-widest text-papier/70"
    >
      Le bestiaire est vide. Invoque une créature pour rouvrir la séance !
    </p>
    <p
      v-else-if="creaturesAffichees.length === 0"
      class="font-display text-xl tracking-widest text-papier/70"
    >
      Aucune créature de ce type.
    </p>
  </div>
</template>

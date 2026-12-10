import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { TYPES } from '../data/types'

export const useCreaturesStore = defineStore('creatures', () => {
  const creatures = ref([
    {
      id: 1,
      nom: 'La Chose des roseaux',
      type: 'Marais',
      legende: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
      pv: 40,
      attaque: 12,
      defense: 6,
      favori: false,
    },
    {
      id: 2,
      nom: 'Le Veilleur du phare',
      type: 'Spectre',
      legende: "Son faisceau balaie le lac. Il cherche quelqu'un.",
      pv: 55,
      attaque: 18,
      defense: 4,
      favori: false,
    },
    {
      id: 3,
      nom: "L'Écailleux du lac noir",
      type: 'Lac',
      legende: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.",
      pv: 80,
      attaque: 25,
      defense: 15,
      favori: false,
    },
    {
      id: 4,
      nom: 'La Momie du grenier',
      type: 'Spectre',
      legende: 'Enroulée de bandelettes, elle attend dans la poussière.',
      pv: 35,
      attaque: 15,
      defense: 20,
      favori: false,
    },
    {
      id: 5,
      nom: 'Le Loup-garou du brouillard',
      type: 'Bête',
      legende: "On l'entend hurler quand la brume monte du marais.",
      pv: 120,
      attaque: 22,
      defense: 18,
      favori: false,
    },
    {
      id: 6,
      nom: 'Le Savant maudit',
      type: 'Savant',
      legende: 'Il voulait réveiller les morts. Il a réveillé pire.',
      pv: 70,
      attaque: 30,
      defense: 10,
      favori: false,
    },
  ])
  const CLE_STOCKAGE = 'bestiaire-lac-noir'

  function estCreatureValide(c) {
    return (
      c !== null &&
      typeof c === 'object' &&
      Number.isInteger(c.id) &&
      typeof c.nom === 'string' &&
      TYPES.includes(c.type) &&
      typeof c.legende === 'string' &&
      Number.isInteger(c.pv) &&
      Number.isInteger(c.attaque) &&
      Number.isInteger(c.defense) &&
      typeof c.favori === 'boolean'
    )
  }

  const sauvegarde = localStorage.getItem(CLE_STOCKAGE)
  if (sauvegarde) {
    try {
      const donnees = JSON.parse(sauvegarde)
      if (Array.isArray(donnees)) creatures.value = donnees.filter(estCreatureValide)
    } catch {
      // sauvegarde illisible : on garde les 6 monstres de départ
    }
  }

  watch(creatures, (valeur) => localStorage.setItem(CLE_STOCKAGE, JSON.stringify(valeur)), {
    deep: true,
  })

  function toggleFavorite(id) {
    const creature = creatures.value.find((c) => c.id === id)
    if (creature) {
      creature.favori = !creature.favori
    }
  }
  function remove(id) {
    creatures.value = creatures.value.filter((c) => c.id !== id)
  }

  function add(data) {
    const nextId = creatures.value.length ? Math.max(...creatures.value.map((c) => c.id)) + 1 : 1
    creatures.value.push({ id: nextId, ...data, favori: false })
  }

  const favorites = computed(() => creatures.value.filter((c) => c.favori))
  const favoritesCount = computed(() => favorites.value.length)
  const totalHp = computed(() => favorites.value.reduce((somme, c) => somme + c.pv, 0))
  const totalAttack = computed(() => favorites.value.reduce((somme, c) => somme + c.attaque, 0))
  const averageAttack = computed(() =>
    favoritesCount.value === 0 ? 0 : totalAttack.value / favoritesCount.value,
  )

  return {
    add,
    averageAttack,
    creatures,
    favorites,
    favoritesCount,
    totalHp,
    totalAttack,
    toggleFavorite,
    remove,
  }
})

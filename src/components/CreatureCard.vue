<script setup>
import { computed } from 'vue'
import { useCreaturesStore } from '../stores/creatures'

const store = useCreaturesStore()
// Prop : la créature reçue du parent. La carte ne la modifie jamais directement,
// elle passe par les actions du store.
const props = defineProps({
  creature: { type: Object, required: true },
})
// 7 devient "07" : padStart complète à gauche avec des zéros
const numero = computed(() => String(props.creature.id).padStart(2, '0'))
// confirm() renvoie true (OK) ou false (Annuler) : on ne bannit que si l'utilisateur confirme
function bannir() {
  if (window.confirm(`Bannir ${props.creature.nom} du bestiaire ?`)) {
    store.remove(props.creature.id)
  }
}
</script>
<template>
  <article
    class="paper odd:-rotate-1 even:rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
  >
    <header class="flex items-start justify-between gap-2">
      <div>
        <p class="font-display text-sm tracking-widest text-encre/60">N° {{ numero }}</p>
        <h3 class="font-display text-3xl leading-none text-sang">
          {{ creature.nom }}
        </h3>
      </div>
      <span
        class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
        >{{ creature.type }}</span
      >
    </header>
    <!-- trim() : une légende vide ou faite d'espaces n'affiche pas de guillemets vides -->
    <p v-if="creature.legende.trim()" class="my-3 border-y border-encre/30 py-2 text-base italic">
      « {{ creature.legende }} »
    </p>
    <dl class="mt-3 grid grid-cols-3 gap-2 text-center">
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♥ PV</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.pv }}</dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.attaque }}</dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.defense }}</dd>
      </div>
    </dl>
    <div class="mt-4 flex gap-2">
      <!-- Deux boutons selon l'état : l'état favori est visible sur la carte.
           Les deux appellent la même action, qui inverse le favori. -->
      <button
        v-if="creature.favori"
        type="button"
        @click="store.toggleFavorite(creature.id)"
        class="flex-1 border-2 border-sang bg-sang px-2 py-2 font-display text-lg tracking-widest text-papier"
      >
        ♥ En favori
      </button>
      <button
        v-else
        type="button"
        @click="store.toggleFavorite(creature.id)"
        class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest text-sang hover:bg-sang hover:text-papier"
      >
        ♡ Ajouter aux favoris
      </button>
      <!-- aria-label : nom lisible pour les lecteurs d'écran -->
      <button
        type="button"
        :aria-label="`Bannir ${creature.nom}`"
        @click="bannir"
        class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
      >
        ✕ Bannir
      </button>
    </div>
  </article>
</template>

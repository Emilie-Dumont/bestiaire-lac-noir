<script setup>
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCreaturesStore } from '../stores/creatures'
import { TYPES } from '../data/types'

const store = useCreaturesStore()
const router = useRouter()
// reactive : un objet qui regroupe tous les champs du formulaire (liés par v-model)
// ref : un booléen qui indique si l'utilisateur a tenté de soumettre le formulaire
// computed : un objet qui contient les messages d'erreur pour chaque champ

const form = reactive({
  nom: '',
  type: 'Lac',
  pv: '',
  attaque: '',
  defense: '',
  legende: '',
})
// Les erreurs n'apparaissent qu'après une première tentative d'envoi
const tentative = ref(false)
// computed : les erreurs se recalculent à chaque frappe. Un champ valide n'a pas de clé.
const erreurs = computed(() => {
  const e = {}
  const nom = form.nom.trim()
  if (nom.length === 0) e.nom = 'Le nom est obligatoire.'
  else if (nom.length < 2 || nom.length > 30) e.nom = 'Le nom doit contenir de 2 à 30 caractères.'
  // Number.isInteger : refuse le champ vide (v-model.number donne '') et les décimales
  if (!Number.isInteger(form.pv) || form.pv < 1 || form.pv > 200) e.pv = 'Entre 1 et 200.'
  if (!Number.isInteger(form.attaque) || form.attaque < 0 || form.attaque > 50)
    e.attaque = 'Entre 0 et 50.'
  if (!Number.isInteger(form.defense) || form.defense < 0 || form.defense > 50)
    e.defense = 'Entre 0 et 50.'
  // La légende est facultative : seule la longueur maximum est contrôlée
  if (form.legende.length > 80) e.legende = '80 caractères maximum.'
  return e
})
// Formulaire valide = aucune clé dans l'objet d'erreurs
const estValide = computed(() => Object.keys(erreurs.value).length === 0)

function soumettre() {
  tentative.value = true
  // Formulaire invalide : on s'arrête, la créature n'est pas créée
  if (!estValide.value) return
  store.add({
    nom: form.nom.trim(),
    type: form.type,
    pv: form.pv,
    attaque: form.attaque,
    defense: form.defense,
    legende: form.legende,
  })
  // Retour automatique à l'écran 1
  router.push('/')
}
</script>

<template>
  <!-- @submit.prevent : empêche le rechargement de la page et appelle soumettre -->
  <form
    @submit.prevent="soumettre"
    class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
  >
    <span
      class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
      >DOSSIER CONFIDENTIEL</span
    >
    <!-- Chaque champ suit le même schéma : label (for = id de l'input), input lié
         par v-model, et un message d'erreur affiché juste en dessous si besoin -->
    <div>
      <label for="nom" class="block font-display text-xl tracking-widest">Nom</label>
      <input
        id="nom"
        v-model="form.nom"
        type="text"
        placeholder="Ex. : L'Ombre du ponton"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      />
      <p v-if="tentative && erreurs.nom" class="mt-1 text-base text-sang">⚠ {{ erreurs.nom }}</p>
    </div>

    <div>
      <label for="type" class="block font-display text-xl tracking-widest">Type</label>
      <!-- Les options viennent de TYPES : une seule liste pour toute l'application -->
      <select
        id="type"
        v-model="form.type"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
      >
        <option v-for="type in TYPES" :key="type">{{ type }}</option>
      </select>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div>
        <label for="pv" class="block font-display text-xl tracking-widest">♥ PV</label>
        <!-- v-model.number : convertit le texte saisi en nombre -->
        <input
          id="pv"
          v-model.number="form.pv"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="tentative && erreurs.pv" class="mt-1 text-base text-sang">⚠ {{ erreurs.pv }}</p>
      </div>
      <div>
        <label for="atk" class="block font-display text-xl tracking-widest">♠ Attaque</label>
        <input
          id="atk"
          v-model.number="form.attaque"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="tentative && erreurs.attaque" class="mt-1 text-base text-sang">
          ⚠ {{ erreurs.attaque }}
        </p>
      </div>
      <div>
        <label for="def" class="block font-display text-xl tracking-widest">♦ Défense</label>
        <input
          id="def"
          v-model.number="form.defense"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="tentative && erreurs.defense" class="mt-1 text-base text-sang">
          ⚠ {{ erreurs.defense }}
        </p>
      </div>
    </div>

    <div>
      <label for="legende" class="block font-display text-xl tracking-widest"
        >Légende (facultatif)</label
      >
      <textarea
        id="legende"
        v-model="form.legende"
        rows="3"
        placeholder="Une phrase qui fait frissonner…"
        class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      ></textarea>
      <p v-if="tentative && erreurs.legende" class="mt-1 text-base text-sang">
        ⚠ {{ erreurs.legende }}
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-5">
      <button
        type="submit"
        class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
      >
        ☠ Invoquer
      </button>
      <RouterLink to="/" class="text-encre/70 hover:text-sang">← Retour au bestiaire</RouterLink>
    </div>
  </form>
</template>

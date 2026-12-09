# Le Bestiaire du Lac Noir

Application Vue 3 réalisée pour l'UE « Framework côté client » (EAFC Charlemagne).
Un registre de créatures d'épouvante : on les consulte, on choisit ses favoris, on en bannit et on en invoque de nouvelles.

- Application en ligne : https://bestiaire-lac-noir.vercel.app
- Dépôt : https://github.com/Emilie-Dumont/bestiaire-lac-noir

## Fonctionnalités

- Bestiaire : liste des créatures sous forme de cartes (nom, type, légende, PV, attaque, défense)
- Favoris : ajout et retrait depuis une carte, état visible sur la carte
- Bannir une créature (elle disparaît aussi des favoris)
- Résumé des favoris : nombre, total des PV, total des attaques, attaque moyenne
- Formulaire d'invocation avec validation et messages d'erreur près des champs
- Deux routes avec barre de navigation : `/` (bestiaire) et `/invoquer` (formulaire)
- Mémoire durable : les données survivent au rechargement de la page

## Technologies

Vue 3 (Composition API, composants monofichiers), Vite, Pinia, Vue Router (mode hash, vues chargées à la demande), Tailwind CSS, déploiement sur Vercel.

## Lancer le projet

```bash
npm install
npm run dev
```

Pour produire la version de production : `npm run build`.

## Choix techniques

- **Store Pinia** : la liste des créatures est l'unique source de données. Les favoris et les totaux sont calculés à partir de cette liste (jamais stockés), ce qui garantit qu'une créature bannie disparaît automatiquement des favoris.
- **Persistance manuelle avec `localStorage`** : la liste est relue au démarrage et réécrite à chaque modification (`watch` en mode `deep`). Choix volontaire : quelques lignes, aucune dépendance en plus, mécanisme entièrement visible.
- **Hash mode** pour le routeur : l'application fonctionne sur un hébergement statique, même en rechargeant la page sur `/#/invoquer`.
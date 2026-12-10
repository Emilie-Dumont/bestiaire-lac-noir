<template>
  <!-- Écran 2 : titre + formulaire (toute la logique est dans InvocationForm) -->
  <section class="mx-auto max-w-xl text-center">
    <h1 class="poster-title font-title text-5xl text-ocre">Page introuvable</h1>
    <p class="mt-6 font-display text-2xl tracking-widest text-papier/80">
      Cette page n'existe pas. Elle a peut-être été dévorée par la créature du lac.
    </p>
    <RouterLink
      to="/"
      class="mt-8 inline-block border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
    >
      ← Retour au bestiaire
    </RouterLink>
  </section>
</template>

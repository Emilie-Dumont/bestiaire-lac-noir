<template>
  <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
      <RouterLink to="/" class="block">
        <span class="block font-display text-sm tracking-[0.4em] text-algue">UNE SÉANCE DE MINUIT</span>
        <span class="poster-title block font-title text-4xl text-ocre sm:text-5xl">Le Bestiaire du Lac Noir</span>
      </RouterLink>
    </div>
  </header>

  <main class="mx-auto max-w-6xl px-4 py-10">
    <RouterView />
  </main>
</template>
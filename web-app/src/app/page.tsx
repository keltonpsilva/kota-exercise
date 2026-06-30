import { PokedexBrowser } from "./_components/pokedex-browser"

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-10 space-y-3">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          National Dex
        </p>
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          Discover Pokémon
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          Search and filter by name, type, ability, and generation. Tap any
          entry to explore stats, story, and type matchups.
        </p>
      </header>
      <PokedexBrowser />
    </main>
  )
}

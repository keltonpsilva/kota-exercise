import { PokemonDetailView } from "./_components/pokemon-detail-view"

type PokemonPageProps = {
  params: Promise<{ id: string }>
}

export default async function PokemonPage({ params }: PokemonPageProps) {
  const { id } = await params

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <PokemonDetailView id={Number(id)} />
    </main>
  )
}

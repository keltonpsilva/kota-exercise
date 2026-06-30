import Link from "next/link"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { formatPokemonId } from "@/lib/pokedex/format"
import { cn } from "@/lib/utils"

type DexNavigationProps = {
  currentId: number
}

export function DexNavigation({ currentId }: DexNavigationProps) {
  const prevId = currentId - 1
  const nextId = currentId + 1
  const hasPrev = prevId >= 1

  return (
    <div className="flex items-center justify-between gap-4">
      {hasPrev ? (
        <Link
          href={`/pokemon/${prevId}`}
          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <ChevronLeftIcon className="size-4" />
          <span className="font-mono">{formatPokemonId(prevId)}</span>
        </Link>
      ) : (
        <span className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-muted-foreground/40">
          <ChevronLeftIcon className="size-4" />
          <span>—</span>
        </span>
      )}

      {hasPrev ? null : (
        <span aria-hidden="true" className="flex-1" />
      )}

      <Link
        href={`/pokemon/${nextId}`}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
          !hasPrev && "ml-auto"
        )}
      >
        <span className="font-mono">{formatPokemonId(nextId)}</span>
        <ChevronRightIcon className="size-4" />
      </Link>
    </div>
  )
}

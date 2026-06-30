import { Button } from "@/components/ui/button"

type ResultsToolbarProps = {
  total: number
  page: number
  pageSize: number
  hasActiveFilters: boolean
  onClearFilters: () => void
}

export function ResultsToolbar({
  total,
  page,
  pageSize,
  hasActiveFilters,
  onClearFilters,
}: ResultsToolbarProps) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, total)

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm font-medium text-muted-foreground">
        {total === 0
          ? "No Pokemon found"
          : `Showing ${start}–${end} of ${total}`}
      </p>
      {hasActiveFilters ? (
        <Button
          variant="outline"
          size="sm"
          className="rounded-full"
          onClick={onClearFilters}
        >
          Clear filters
        </Button>
      ) : null}
    </div>
  )
}

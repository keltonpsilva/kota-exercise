import { SearchIcon } from "lucide-react"

import { Input } from "@/components/ui/input"

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative w-full">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search by name..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-xl border-border/60 bg-background pl-10 shadow-sm"
        aria-label="Search Pokemon by name"
      />
    </div>
  )
}

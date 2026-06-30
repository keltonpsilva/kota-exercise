import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ABILITY_OPTIONS,
  GENERATION_OPTIONS,
  TYPE_OPTIONS,
  type FilterOption,
} from "@/lib/pokedex/options"

type FilterBarProps = {
  type: string
  ability: string
  generation: string
  onTypeChange: (value: string) => void
  onAbilityChange: (value: string) => void
  onGenerationChange: (value: string) => void
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: FilterOption[]
  onChange: (value: string) => void
}) {
  return (
    <Select
      value={value || "all"}
      onValueChange={(nextValue) => onChange(nextValue === "all" ? "" : nextValue)}
    >
      <SelectTrigger
        className="h-11 w-full min-w-[140px] rounded-xl border-border/60 bg-background shadow-sm"
        aria-label={label}
      >
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All {label}</SelectItem>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function FilterBar({
  type,
  ability,
  generation,
  onTypeChange,
  onAbilityChange,
  onGenerationChange,
}: FilterBarProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <FilterSelect
        label="Types"
        value={type}
        options={TYPE_OPTIONS}
        onChange={onTypeChange}
      />
      <FilterSelect
        label="Abilities"
        value={ability}
        options={ABILITY_OPTIONS}
        onChange={onAbilityChange}
      />
      <FilterSelect
        label="Generations"
        value={generation}
        options={GENERATION_OPTIONS}
        onChange={onGenerationChange}
      />
    </div>
  )
}

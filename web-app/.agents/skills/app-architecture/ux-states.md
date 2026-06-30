# UX States

Every list/feature page must handle four states: loading, error, empty (no data), and empty (no matches).

## State priority

Render in this order inside the content area:

1. **Error** — `list.isError`
2. **Loading** — `list.isLoading`
3. **Empty (no data)** — `rawCount === 0` (unfiltered list is empty)
4. **Empty (no matches)** — `filteredItems.length === 0` but `rawCount > 0`
5. **Content** — render the table/list

## Loading state

Show a `Spinner` with descriptive text inside a padded container:

```tsx
<div className="p-6">
  <div className="flex items-center gap-2 text-sm text-muted-foreground">
    <Spinner className="size-4" />
    Loading <feature>…
  </div>
</div>
```

## Error state

Show a small inline error block with the error message:

```tsx
<div className="p-6 text-sm">
  <div className="font-medium">Could not load <feature></div>
  <div className="mt-1 text-muted-foreground">
    {list.error instanceof Error ? list.error.message : "Unknown error"}
  </div>
</div>
```

## Empty state (no data)

Use the `Empty/*` compound components. Include a primary action when creation is supported:

```tsx
<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon">
      <span className="text-2xl">📋</span>
    </EmptyMedia>
    <EmptyTitle>No <feature></EmptyTitle>
    <EmptyDescription>
      There are no <feature> yet.
    </EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button onClick={openCreate}>
      <PlusIcon className="size-4" />
      Add <feature>
    </Button>
  </EmptyContent>
</Empty>
```

## Empty state (no matches)

Same `Empty/*` components but without a create action — suggest adjusting filters:

```tsx
<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon">
      <span className="text-2xl">🔎</span>
    </EmptyMedia>
    <EmptyTitle>No matching <feature></EmptyTitle>
    <EmptyDescription>
      Try adjusting your search or filters.
    </EmptyDescription>
  </EmptyHeader>
</Empty>
```

## Mutation feedback

- Show `toast.success()` on successful mutations.
- Disable submit buttons while `mutation.isPending`.
- Pass `isSubmitting` to dialog components.
- Close dialogs and reset selection targets in `onSuccess` handlers.

## Dialog state management

Keep dialog open/close and target entity in page-level state:

```tsx
const [formOpen, setFormOpen] = React.useState(false);
const [formTarget, setFormTarget] = React.useState<FeatureResponse | null>(null);

function handleFormOpenChange(open: boolean) {
  setFormOpen(open);
  if (!open) setFormTarget(null);
}
```

Reset the target when the dialog closes to avoid stale data on reopen.

## Route-level loading

For pages that benefit from instant navigation feedback, add `loading.tsx` next to `page.tsx`:

```tsx
import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div className="flex items-center gap-2 p-6 text-sm text-muted-foreground">
      <Spinner className="size-4" />
      Loading…
    </div>
  );
}
```

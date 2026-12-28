import type { Filter } from "@/lib/tasks";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Tutte" },
  { value: "active", label: "Da fare" },
  { value: "done", label: "Completate" },
];

type TaskFiltersProps = {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  completed: number;
  onClearCompleted: () => void;
};

export function TaskFilters({
  filter,
  onFilterChange,
  completed,
  onClearCompleted,
}: TaskFiltersProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
      <div className="grid grid-cols-3 gap-0.5 rounded-lg bg-surface-muted p-1 sm:inline-flex sm:grid-cols-none">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onFilterChange(item.value)}
            aria-pressed={filter === item.value}
            className={`min-h-10 rounded px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-0 sm:py-1.5 ${
              filter === item.value
                ? "bg-primary-soft text-accent"
                : "text-muted-strong hover:bg-surface hover:text-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onClearCompleted}
        disabled={completed === 0}
        className="min-h-10 rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-error-soft hover:text-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error disabled:pointer-events-none disabled:opacity-40 sm:min-h-0 sm:py-1.5"
      >
        Elimina completate
      </button>
    </div>
  );
}

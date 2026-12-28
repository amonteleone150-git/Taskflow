import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/layout/calendar-toolbar-icons";
import { Button } from "@/components/ui/button";
import { cardSurface } from "@/components/ui/card";

export type CalendarView =
  | "dayGridMonth"
  | "timeGridWeek"
  | "timeGridDay"
  | "listMonth";

const views = [
  { value: "dayGridMonth", label: "Mese" },
  { value: "timeGridWeek", label: "Settimana" },
  { value: "timeGridDay", label: "Giorno" },
  { value: "listMonth", label: "Agenda" },
] as const;

type CalendarToolbarProps = {
  view: CalendarView;
  /** Titolo del periodo corrente (es. "ottobre 2026"), fornito da FullCalendar. */
  periodLabel: string;
  onViewChange: (view: CalendarView) => void;
  onPrev: () => void;
  onNext: () => void;
  onCreate: () => void;
};

export function CalendarToolbar({
  view,
  periodLabel,
  onViewChange,
  onPrev,
  onNext,
  onCreate,
}: CalendarToolbarProps) {
  return (
    <div
      className={`${cardSurface} flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4`}
    >
      <div className="flex min-w-0 items-baseline gap-2">
        <h2 className="shrink-0 font-display text-lg font-semibold tracking-[0.01em] text-foreground sm:text-[22px]">
          Calendario
        </h2>
        <span className="truncate text-sm font-medium text-muted">
          {periodLabel}
        </span>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex items-center justify-between gap-2">
          <div
            className="flex shrink-0 items-center rounded-lg border border-border bg-surface p-0.5"
            role="group"
            aria-label="Navigazione calendario"
          >
            <button
              type="button"
              onClick={onPrev}
              className="flex h-10 w-10 items-center justify-center rounded text-muted-strong transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-8 sm:w-8"
              aria-label="Periodo precedente"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              onClick={onNext}
              className="flex h-10 w-10 items-center justify-center rounded text-muted-strong transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-8 sm:w-8"
              aria-label="Periodo successivo"
            >
              <ChevronRightIcon />
            </button>
          </div>

          <div
            className="grid min-w-0 flex-1 grid-cols-4 gap-0.5 rounded-lg bg-surface-muted p-0.5 sm:flex sm:flex-none"
            role="group"
            aria-label="Viste calendario"
          >
            {views.map((v) => (
              <button
                key={v.value}
                type="button"
                onClick={() => onViewChange(v.value)}
                aria-pressed={view === v.value}
                className={`min-h-10 rounded px-1.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-0 sm:px-3 sm:py-1.5 sm:text-sm ${
                  view === v.value
                    ? "bg-primary-soft text-accent"
                    : "text-muted-strong hover:bg-surface hover:text-foreground"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <Button type="button" size="responsive" onClick={onCreate}>
          Nuovo evento
        </Button>
      </div>
    </div>
  );
}

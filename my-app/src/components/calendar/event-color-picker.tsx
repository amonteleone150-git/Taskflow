import { eventColorOptions } from "@/lib/calendar";
import type { EventFormData } from "@/components/calendar/event-form";
import { CheckIcon } from "@/components/ui/icons";

type EventColorPickerProps = {
  value: EventFormData["color"];
  onChange: (color: EventFormData["color"]) => void;
};

export function EventColorPicker({ value, onChange }: EventColorPickerProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-muted-strong">
        Colore
      </label>
      <div className="flex flex-wrap gap-2.5 sm:gap-2">
        {eventColorOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`relative h-10 w-10 rounded-full transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-9 sm:w-9 ${opt.bg} ${
              value === opt.value
                ? "scale-105 ring-2 ring-primary ring-offset-2 ring-offset-surface"
                : ""
            }`}
            aria-label={opt.label}
            aria-pressed={value === opt.value}
          >
            {value === opt.value && (
              <span className="absolute inset-0 flex items-center justify-center text-white">
                <CheckIcon className="h-3 w-3" />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

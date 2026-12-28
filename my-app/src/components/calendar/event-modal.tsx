"use client";

import { useEffect } from "react";
import type { EventFormData } from "@/components/calendar/event-form";
import { EventColorPicker } from "@/components/calendar/event-color-picker";
import { EventDescriptionField } from "@/components/calendar/event-description-field";
import { EventBasicsFields } from "@/components/calendar/event-form-fields";
import { Button } from "@/components/ui/button";
import { CloseIcon } from "@/components/ui/icons";
import { IconButton } from "@/components/ui/icon-button";

type EventModalProps = {
  editing: boolean;
  formData: EventFormData;
  onFormChange: (data: EventFormData) => void;
  errors: Record<string, string>;
  onSubmit: (event: React.FormEvent) => void;
  onClose: () => void;
  onDelete: () => void;
};

export function EventModal({
  editing,
  formData,
  onFormChange,
  errors,
  onSubmit,
  onClose,
  onDelete,
}: EventModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Chiudi finestra"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/35 dark:bg-black/60"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-modal-title"
        className="relative flex max-h-[92dvh] w-full max-w-md animate-rise flex-col overflow-hidden rounded-t-2xl border border-border-subtle bg-surface shadow-large sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl"
      >
        <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-border sm:hidden" />

        <div className="flex shrink-0 items-center justify-between px-4 pb-2 pt-2 sm:px-6 sm:pb-0 sm:pt-6">
          <h3
            id="event-modal-title"
            className="font-display text-xl font-semibold tracking-[0.01em] text-foreground"
          >
            {editing ? "Modifica evento" : "Nuovo evento"}
          </h3>
          <IconButton variant="muted" onClick={onClose} aria-label="Chiudi">
            <CloseIcon />
          </IconButton>
        </div>

        <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-6">
            <EventBasicsFields
              formData={formData}
              onFormChange={onFormChange}
              errors={errors}
            />

            <EventColorPicker
              value={formData.color}
              onChange={(color) => onFormChange({ ...formData, color })}
            />

            <EventDescriptionField
              value={formData.description}
              onChange={(description) =>
                onFormChange({ ...formData, description })
              }
            />
          </div>

          <div className="flex shrink-0 flex-col gap-2 border-t border-border-subtle bg-surface px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 sm:flex-row sm:justify-end sm:gap-3 sm:px-6 sm:py-4">
            <Button
              type="button"
              variant="secondary"
              size="responsive"
              onClick={onClose}
            >
              Annulla
            </Button>
            {editing && (
              <Button
                type="button"
                variant="danger"
                size="responsive"
                onClick={onDelete}
              >
                Elimina
              </Button>
            )}
            <Button type="submit" size="responsive">
              {editing ? "Salva" : "Crea"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

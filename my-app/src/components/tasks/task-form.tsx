import type { RefObject } from "react";
import type { Priority } from "@/lib/tasks";
import { inputClass, selectClass } from "@/components/ui/text-field";
import { Button } from "@/components/ui/button";
import { cardSurface } from "@/components/ui/card";

type TaskFormProps = {
  title: string;
  onTitleChange: (value: string) => void;
  priority: Priority;
  onPriorityChange: (value: Priority) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  onSubmit: (event: React.FormEvent) => void;
};

export function TaskForm({
  title,
  onTitleChange,
  priority,
  onPriorityChange,
  inputRef,
  onSubmit,
}: TaskFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className={`${cardSurface} flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-5`}
    >
      <label htmlFor="task-title" className="sr-only">
        Titolo attività
      </label>
      <input
        id="task-title"
        ref={inputRef}
        value={title}
        onChange={(event) => onTitleChange(event.target.value)}
        placeholder="Cosa devi fare?"
        className={`${inputClass} flex-1`}
      />
      <select
        id="task-priority"
        value={priority}
        onChange={(event) => onPriorityChange(event.target.value as Priority)}
        aria-label="Priorità"
        className={selectClass}
      >
        <option value="low">Bassa</option>
        <option value="medium">Media</option>
        <option value="high">Alta</option>
      </select>
      <Button type="submit">
        Aggiungi
      </Button>
    </form>
  );
}

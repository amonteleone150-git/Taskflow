import {
  CheckIcon,
  TrashIcon,
  PencilIcon,
} from "@/components/ui/icons";
import { IconButton } from "@/components/ui/icon-button";
import { inputClass } from "@/components/ui/text-field";
import { priorityLabels, priorityStyles, type Task } from "@/lib/tasks";

type TaskItemProps = {
  task: Task;
  editing: boolean;
  draftTitle: string;
  onDraftTitleChange: (value: string) => void;
  onToggle: () => void;
  onRemove: () => void;
  onStartEdit: () => void;
  onCommitEdit: () => void;
  onCancelEdit: () => void;
};

export function TaskItem({
  task,
  editing,
  draftTitle,
  onDraftTitleChange,
  onToggle,
  onRemove,
  onStartEdit,
  onCommitEdit,
  onCancelEdit,
}: TaskItemProps) {
  return (
    <li className="animate-rise group flex min-h-12 items-center gap-2.5 border-b border-border-subtle px-3 py-2.5 transition-colors last:border-b-0 sm:gap-3 sm:px-4 sm:py-3 sm:hover:bg-surface-muted">
      <button
        type="button"
        onClick={onToggle}
        aria-label={task.done ? "Segna come da fare" : "Segna come completata"}
        aria-pressed={task.done}
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-[4px] border-[1.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-4 sm:w-4 ${
          task.done
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input-hover bg-surface hover:border-primary"
        }`}
      >
        {task.done ? <CheckIcon /> : null}
      </button>

      {editing ? (
        <input
          autoFocus
          value={draftTitle}
          onChange={(event) => onDraftTitleChange(event.target.value)}
          onBlur={onCommitEdit}
          onKeyDown={(event) => {
            if (event.key === "Enter") onCommitEdit();
            if (event.key === "Escape") onCancelEdit();
          }}
          className={`${inputClass} min-w-0 flex-1`}
        />
      ) : (
        <button
          type="button"
          onDoubleClick={onStartEdit}
          onClick={onToggle}
          className={`min-w-0 flex-1 break-words text-left text-sm leading-[1.6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
            task.done ? "text-muted line-through" : "text-foreground"
          }`}
        >
          {task.title}
        </button>
      )}

      <span
        className={`shrink-0 rounded px-1.5 py-0.5 text-[11px] font-medium sm:px-2 sm:text-xs ${priorityStyles[task.priority]}`}
      >
        {priorityLabels[task.priority]}
      </span>

      <div className="-mr-1.5 flex shrink-0 items-center gap-0 sm:mr-0 sm:gap-1 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:focus-within:opacity-100">
        <IconButton
          onClick={onStartEdit}
          aria-label="Modifica"
          className="p-0 sm:h-8 sm:w-8"
        >
          <PencilIcon className="text-muted" />
        </IconButton>
        <IconButton
          onClick={onRemove}
          aria-label="Elimina"
          variant="danger"
          className="p-0 sm:h-8 sm:w-8"
        >
          <TrashIcon className="text-muted" />
        </IconButton>
      </div>
    </li>
  );
}

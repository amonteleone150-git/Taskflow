"use client";

import { TaskFilters } from "@/components/tasks/task-filters";
import { TaskForm } from "@/components/tasks/task-form";
import { TaskItem } from "@/components/tasks/task-item";
import { TaskStats } from "@/components/tasks/task-stats";
import { useTasks } from "@/components/tasks/use-tasks";
import { cardSurface } from "@/components/ui/card";

export function TaskBoard({ userId }: { userId: string }) {
  const {
    loaded,
    title,
    setTitle,
    priority,
    setPriority,
    filter,
    setFilter,
    editingId,
    setEditingId,
    draftTitle,
    setDraftTitle,
    inputRef,
    addTask,
    toggleTask,
    removeTask,
    startEdit,
    commitEdit,
    clearCompleted,
    visible,
    remaining,
    completed,
    progress,
  } = useTasks(userId);

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <TaskForm
        title={title}
        onTitleChange={setTitle}
        priority={priority}
        onPriorityChange={setPriority}
        inputRef={inputRef}
        onSubmit={addTask}
      />

      <TaskStats
        remaining={remaining}
        completed={completed}
        progress={progress}
      />

      <TaskFilters
        filter={filter}
        onFilterChange={setFilter}
        completed={completed}
        onClearCompleted={clearCompleted}
      />

      {visible.length > 0 && (
        <ul className={`${cardSurface} flex flex-col overflow-hidden`}>
          {visible.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              editing={editingId === task.id}
              draftTitle={draftTitle}
              onDraftTitleChange={setDraftTitle}
              onToggle={() => toggleTask(task.id)}
              onRemove={() => removeTask(task.id)}
              onStartEdit={() => startEdit(task)}
              onCommitEdit={commitEdit}
              onCancelEdit={() => setEditingId(null)}
            />
          ))}
        </ul>
      )}

      {loaded && visible.length === 0 && (
        <p className="rounded-lg border border-dashed border-border bg-surface px-4 py-10 text-center text-sm text-muted sm:py-12">
          Nessuna attività qui. Aggiungine una per iniziare! ✨
        </p>
      )}
    </div>
  );
}
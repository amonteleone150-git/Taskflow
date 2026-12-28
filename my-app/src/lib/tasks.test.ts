import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getTasksStorageKey,
  isTask,
  priorityLabels,
  seedTasks,
  type Task,
} from "./tasks";

test("isTask accetta un task valido", () => {
  const task: Task = {
    id: "task-1",
    title: "Scrivere i test",
    done: false,
    priority: "high",
    createdAt: 123,
  };

  assert.equal(isTask(task), true);
});

test("isTask rifiuta valori non validi", () => {
  assert.equal(isTask(null), false);
  assert.equal(isTask("task"), false);
  assert.equal(isTask({ id: "1", title: "x", done: "no" }), false);
  assert.equal(
    isTask({
      id: "1",
      title: "x",
      done: false,
      priority: "urgent",
      createdAt: 1,
    }),
    false,
  );
  assert.equal(
    isTask({
      id: "1",
      title: "x",
      done: false,
      priority: "low",
      createdAt: "1",
    }),
    false,
  );
});

test("getTasksStorageKey isola i dati per utente", () => {
  assert.notEqual(
    getTasksStorageKey("user-a"),
    getTasksStorageKey("user-b"),
  );
  assert.match(getTasksStorageKey("user-a"), /^taskflow\.tasks\.v1\./);
});

test("seedTasks e etichette priorità sono coerenti", () => {
  assert.equal(seedTasks.every(isTask), true);
  assert.deepEqual(Object.keys(priorityLabels), ["low", "medium", "high"]);
});

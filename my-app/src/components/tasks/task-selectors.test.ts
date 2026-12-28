import assert from "node:assert/strict";
import { test } from "node:test";
import { filterTasks, getTaskStats } from "./task-selectors";
import type { Task } from "../../lib/tasks";

const tasks: Task[] = [
  {
    id: "1",
    title: "Da fare",
    done: false,
    priority: "high",
    createdAt: 1,
  },
  {
    id: "2",
    title: "Completata",
    done: true,
    priority: "low",
    createdAt: 2,
  },
];

test("filterTasks filtra per stato", () => {
  assert.equal(filterTasks(tasks, "all").length, 2);
  assert.deepEqual(
    filterTasks(tasks, "active").map((task) => task.id),
    ["1"],
  );
  assert.deepEqual(
    filterTasks(tasks, "done").map((task) => task.id),
    ["2"],
  );
});

test("getTaskStats calcola conteggi e percentuale", () => {
  assert.deepEqual(getTaskStats([]), {
    remaining: 0,
    completed: 0,
    progress: 0,
  });
  assert.deepEqual(getTaskStats(tasks), {
    remaining: 1,
    completed: 1,
    progress: 50,
  });
  assert.deepEqual(getTaskStats([tasks[1]]), {
    remaining: 0,
    completed: 1,
    progress: 100,
  });
});

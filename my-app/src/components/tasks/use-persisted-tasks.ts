"use client";

import { useEffect, useState } from "react";
import { loadTasks, saveTasks, seedTasks, type Task } from "@/lib/tasks";

/** Carica e persiste i task dell'utente corrente nel localStorage. */
export function usePersistedTasks(userId: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);

  const loaded = loadedFor === userId;

  // Caricamento iniziale dei soli task dell'utente corrente.
  // Avviene dopo il mount perché localStorage non esiste lato server:
  // impostare lo stato durante il render causerebbe mismatch di idratazione.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setTasks(loadTasks(userId) ?? seedTasks);
    setLoadedFor(userId);
  }, [userId]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Persistenza ad ogni modifica, solo dopo aver caricato i dati dell'utente.
  useEffect(() => {
    if (!loaded) return;
    saveTasks(userId, tasks);
  }, [tasks, userId, loaded]);

  return { loaded, tasks, setTasks };
}

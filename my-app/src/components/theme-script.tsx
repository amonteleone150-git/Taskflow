"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

/**
 * Inserisce lo script del tema nell'HTML generato dal server (dentro <head>),
 * fuori dall'albero idratato da React. In questo modo non viene eseguito né
 * segnalato durante il rendering client e non interferisce con l'idratazione.
 */
export function ThemeScript({ html }: { html: string }) {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return (
      <script
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  });

  return null;
}

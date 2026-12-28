"use client";

/**
 * Esegue uno script inline durante il parsing HTML (SSR) senza che React
 * tenti di eseguirlo durante il rendering lato client.
 * Vedi: node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

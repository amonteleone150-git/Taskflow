export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Caricamento in corso"
      className="flex flex-1 items-center justify-center py-16"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}

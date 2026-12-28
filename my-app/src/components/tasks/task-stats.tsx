import { cardSurface } from "@/components/ui/card";

type TaskStatsProps = {
  remaining: number;
  completed: number;
  progress: number;
};

export function TaskStats({ remaining, completed, progress }: TaskStatsProps) {
  return (
    <div className={`${cardSurface} px-4 py-3.5 sm:px-5 sm:py-4`}>
      <div className="flex items-center justify-between gap-3 text-[13px] text-muted sm:text-sm">
        <span className="min-w-0 tabular-nums">
          <span className="font-medium text-foreground">{remaining}</span> da
          fare ·{" "}
          <span className="font-medium text-foreground">{completed}</span>{" "}
          completate
        </span>
        <span className="shrink-0 font-medium tabular-nums text-foreground">
          {progress}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-2.5 h-2 overflow-hidden rounded-full bg-surface-muted"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

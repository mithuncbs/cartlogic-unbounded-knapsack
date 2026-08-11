import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SPEEDS = [0.5, 1, 2, 4];

export function DPControls({
  playing,
  onPlayPause,
  onReplay,
  onPrev,
  onNext,
  speed,
  onSpeedChange,
  stepLabel,
  progress,
  narrative,
}: {
  playing: boolean;
  onPlayPause: () => void;
  onReplay: () => void;
  onPrev: () => void;
  onNext: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  stepLabel: string;
  progress: number;
  narrative: string;
}) {
  return (
    <div className="rounded-card border border-line bg-paper-raised p-5 shadow-soft dark:border-line-dark dark:bg-paper-raised-dark">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="icon" onClick={onPrev} aria-label="Previous step">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button size="icon" onClick={onPlayPause} aria-label={playing ? "Pause" : "Play"}>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <Button variant="secondary" size="icon" onClick={onNext} aria-label="Next step">
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onReplay} aria-label="Replay from start">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-1.5">
          <Gauge className="h-3.5 w-3.5 text-ink-soft dark:text-ink-soft-dark" />
          {SPEEDS.map((s) => (
            <button
              key={s}
              onClick={() => onSpeedChange(s)}
              className={cn(
                "rounded-full px-2.5 py-1 text-xs font-semibold text-ink-soft transition-colors dark:text-ink-soft-dark",
                speed === s
                  ? "bg-market text-paper-raised dark:bg-market-dark dark:text-ink"
                  : "hover:bg-market-soft hover:text-market dark:hover:bg-market-soft-dark dark:hover:text-market-dark"
              )}
            >
              {s}×
            </button>
          ))}
        </div>

        <span className="font-mono text-xs text-ink-soft dark:text-ink-soft-dark">{stepLabel}</span>
      </div>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-market-soft dark:bg-market-soft-dark">
        <div
          className="h-full rounded-full bg-market transition-[width] duration-200 dark:bg-market-dark"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-4 min-h-[2.5rem] text-sm leading-relaxed text-ink-soft dark:text-ink-soft-dark">
        {narrative}
      </p>
    </div>
  );
}

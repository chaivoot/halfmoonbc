"use client";


const button =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-black ring-1 ring-border hover:bg-bg disabled:cursor-default disabled:opacity-30";

function Arrow({ up }: { up?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={up ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
    </svg>
  );
}

// Up/down arrows for one dog in the admin list. Taps are not blocked while a
// save is in flight, so several quick taps all count (see DogList).
export function DogMoveButtons({
  name,
  canUp,
  canDown,
  onMove,
}: {
  name: string;
  canUp: boolean;
  canDown: boolean;
  onMove: (direction: "up" | "down") => void;
}) {
  const move = onMove;
  return (
    <div className="flex shrink-0 flex-col gap-1.5">
      <button type="button" className={button} disabled={!canUp} onClick={() => move("up")} aria-label={`เลื่อน ${name} ขึ้น`}>
        <Arrow up />
      </button>
      <button type="button" className={button} disabled={!canDown} onClick={() => move("down")} aria-label={`เลื่อน ${name} ลง`}>
        <Arrow />
      </button>
    </div>
  );
}

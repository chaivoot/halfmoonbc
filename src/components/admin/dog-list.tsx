"use client";

import Image from "next/image";
import Link from "next/link";
import { useOptimistic, useTransition } from "react";
import { moveDogAction } from "@/app/admin/actions";
import { DogMoveButtons } from "@/components/admin/dog-move-buttons";
import { DogQuickActions } from "@/components/admin/dog-quick-actions";
import type { AdminDog } from "@/lib/admin-dogs";
import { categoryLabel, isFamily, statusRank } from "@/lib/dogs";

type Move = { id: string; direction: "up" | "down" };

// Dogs only swap places with neighbours of the same category and status.
const sameGroup = (a?: AdminDog, b?: AdminDog) =>
  !!a && !!b && a.category === b.category && statusRank(a.status) === statusRank(b.status);

// Swap a dog with its neighbour in the list, as moveDogAction does on the server.
function applyMove(dogs: AdminDog[], { id, direction }: Move): AdminDog[] {
  const i = dogs.findIndex((d) => d.id === id);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || !sameGroup(dogs[i], dogs[j])) return dogs;
  const next = [...dogs];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

// The admin dog list. Arrow taps reorder the list on screen at once; the
// server saves in the background and the page catches up when it answers.
export function DogList({ dogs }: { dogs: AdminDog[] }) {
  const [list, addMove] = useOptimistic(dogs, applyMove);
  const [, startTransition] = useTransition();

  const move = (id: string, direction: "up" | "down") =>
    startTransition(async () => {
      addMove({ id, direction });
      await moveDogAction(id, direction);
    });

  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {list.map((d, i) => (
        <li key={d.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-3">
          <div className="flex items-center gap-2">
            <Link href={`/admin/dogs/${d.id}`} className="flex min-w-0 flex-1 items-center gap-3 text-ink">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-placeholder">
                {d.coverPhoto && <Image src={d.coverPhoto} alt="" fill sizes="80px" className="object-cover" />}
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="truncate text-lg font-semibold">
                  {d.name || <span className="text-text-3">(ยังไม่ตั้งชื่อ)</span>}
                  {d.nameTh && <span className="ml-2 text-[15px] font-normal text-text-3">{d.nameTh}</span>}
                </span>
                <span className="text-sm text-text-3">
                  {isFamily(d) ? "ครอบครัว Halfmoon" : categoryLabel[d.category]} · {d.photoCount} รูป
                  {!d.isPublished && (
                    <span className="ml-2 rounded-full bg-ink px-2 py-0.5 text-xs text-white">ซ่อนอยู่</span>
                  )}
                </span>
                <span className="text-sm font-semibold text-black underline underline-offset-4">แก้ไข</span>
              </div>
            </Link>
            <DogMoveButtons
              name={d.name || "น้อง"}
              canUp={sameGroup(d, list[i - 1])}
              canDown={sameGroup(d, list[i + 1])}
              onMove={(direction) => move(d.id, direction)}
            />
          </div>
          <DogQuickActions
            id={d.id}
            status={d.status}
            isPublished={d.isPublished}
            canHaveStatus={d.category !== "parent"}
          />
        </li>
      ))}
    </ul>
  );
}

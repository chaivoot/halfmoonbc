"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { dogPath } from "@/lib/dogs";
import type { HandoverPhoto } from "@/lib/queries";

// How many photos show before "ดูทั้งหมด".
const FIRST = 8;

// วันส่งมอบ: photos from the day puppies went home, in a grid like
// ครอบครัว Halfmoon. Each photo opens that dog's page.
export function HandoverGallery({ photos }: { photos: HandoverPhoto[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? photos : photos.slice(0, FIRST);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-[720px] flex-col gap-3">
        <span className="font-heading text-sm font-semibold text-accent-text">วันส่งมอบ</span>
        <h2 className="font-heading m-0 text-[30px] font-bold leading-[1.2] md:text-[40px]">ส่งถึงมือครอบครัวใหม่</h2>
        <p className="m-0 text-text-2">บรรยากาศวันส่งมอบ ทั้งขับรถไปส่งถึงบ้าน และครอบครัวที่มารับน้องที่ฟาร์ม</p>
      </div>

      {photos.length === 0 && <p className="m-0 text-text-2">เร็วๆ นี้</p>}

      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-4 md:gap-4">
        {shown.map((p) => {
          const img = (
            <Image
              src={p.url}
              alt={p.name ? `วันรับ ${p.name} กลับบ้าน` : "วันส่งมอบน้องบอร์เดอร์คอลลี่จาก Halfmoon"}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
            />
          );
          return (
            <li key={p.url}>
              <figure className="m-0 flex flex-col gap-2">
                {p.slug ? (
                  <Link
                    href={dogPath(p.slug)}
                    className="relative block aspect-square overflow-hidden rounded-2xl bg-placeholder"
                    aria-label={`ดูหน้าของ ${p.name}`}
                  >
                    {img}
                  </Link>
                ) : (
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-placeholder">{img}</div>
                )}
                {p.name && <figcaption className="text-[15px] font-semibold text-ink">{p.name}</figcaption>}
              </figure>
            </li>
          );
        })}
      </ul>

      {!all && photos.length > FIRST && (
        <button
          type="button"
          onClick={() => setAll(true)}
          className="inline-flex min-h-12 cursor-pointer items-center self-center rounded-full bg-black px-6 font-semibold text-white hover:bg-ink"
        >
          ดูทั้งหมด ({photos.length})
        </button>
      )}
    </div>
  );
}

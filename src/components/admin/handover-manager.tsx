"use client";

import Image from "next/image";
import { useRef, useState, useTransition } from "react";
import { addHandoverUploadsAction, deleteHandoverUploadAction } from "@/app/admin/actions";
import { Notice, primaryButton } from "@/components/admin/ui-client";
import type { HandoverUpload } from "@/lib/admin-dogs";
import { uploadPhotos } from "@/lib/upload-photos";

// Upload photos straight into the วันส่งมอบ section, without choosing a dog.
export function HandoverManager({ initial }: { initial: HandoverUpload[] }) {
  const [photos, setPhotos] = useState(initial);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);
  const busy = progress !== null || pending;

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    setError(null);
    const {
      urls,
      failed: uploadFailed,
      reason,
    } = await uploadPhotos(files, {
      folder: "handover",
      payload: "handover",
      watermark: true,
      onProgress: (done, total) => setProgress({ done, total }),
    });
    let failed = uploadFailed;
    if (urls.length) {
      try {
        setPhotos(await addHandoverUploadsAction(urls));
      } catch {
        failed += urls.length;
      }
    }
    setProgress(null);
    if (inputRef.current) inputRef.current.value = "";
    if (failed) setError(`อัปโหลดไม่สำเร็จ ${failed} รูป ลองใหม่อีกครั้ง${reason ? ` (สาเหตุ: ${reason})` : ""}`);
  }

  function remove(id: string) {
    if (!confirm("ลบรูปนี้?")) return;
    startTransition(async () => {
      try {
        setPhotos(await deleteHandoverUploadAction(id));
      } catch {
        setError("ลบไม่สำเร็จ ลองใหม่อีกครั้ง");
      }
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {error && <Notice tone="error">{error}</Notice>}
      <label className={`${primaryButton} cursor-pointer self-start ${busy ? "pointer-events-none opacity-50" : ""}`}>
        {progress ? `กำลังอัปโหลด ${progress.done}/${progress.total}...` : "+ เพิ่มรูปวันส่งมอบ"}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          disabled={busy}
          onChange={(e) => handleFiles(e.target.files)}
          className="sr-only"
        />
      </label>

      {photos.length === 0 ? (
        <p className="m-0 text-text-2">ยังไม่มีรูป</p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3">
          {photos.map((p, i) => (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-white">
              <div className="relative aspect-square bg-placeholder">
                <Image
                  src={p.url}
                  alt={`รูปวันส่งมอบที่ ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 240px"
                  className="object-cover"
                />
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => remove(p.id)}
                className="min-h-11 cursor-pointer text-sm font-semibold text-[#B42318] hover:bg-[#FDE2E1] disabled:opacity-50"
              >
                ลบ
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

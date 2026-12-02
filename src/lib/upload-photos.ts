// Browser-only: resize (and optionally watermark) photos, then upload them
// straight to Vercel Blob with a token from /api/admin/upload.
import { upload } from "@vercel/blob/client";
import { photoExt, preparePhoto } from "@/lib/prepare-photo";

export type UploadResult = { urls: string[]; failed: number; reason: string };

export async function uploadPhotos(
  files: FileList,
  opts: {
    // Blob folder, e.g. `dogs/<id>` or `handover`; the upload route checks it against `payload`.
    folder: string;
    payload: string;
    watermark: boolean;
    onProgress: (done: number, total: number) => void;
  },
): Promise<UploadResult> {
  const list = Array.from(files).filter((f) => f.type.startsWith("image/") || f.name.match(/\.(heic|heif)$/i));
  const urls: string[] = [];
  let failed = 0;
  let reason = "";
  opts.onProgress(0, list.length);
  for (const [i, file] of list.entries()) {
    try {
      const blob = await preparePhoto(file, opts.watermark);
      const result = await upload(`${opts.folder}/photo.${photoExt(blob)}`, blob, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
        clientPayload: opts.payload,
        contentType: blob.type,
      });
      urls.push(result.url);
    } catch (e) {
      console.error(e);
      failed++;
      reason ||= e instanceof Error ? e.message : String(e);
    }
    opts.onProgress(i + 1, list.length);
  }
  return { urls, failed, reason };
}

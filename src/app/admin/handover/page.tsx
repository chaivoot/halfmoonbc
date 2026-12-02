import Link from "next/link";
import { HandoverManager } from "@/components/admin/handover-manager";
import { AdminHeader } from "@/components/admin/ui";
import { listHandoverUploads } from "@/lib/admin-dogs";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "รูปวันส่งมอบ - Halfmoon" };

export default async function HandoverAdminPage() {
  await requireAdmin();
  const photos = await listHandoverUploads();

  return (
    <>
      <AdminHeader />
      <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6">
        <Link href="/admin" className="text-[15px] text-black underline underline-offset-4">
          กลับไปรายการสุนัข
        </Link>
        <h1 className="font-heading m-0 text-3xl font-bold">รูปวันส่งมอบ</h1>
        <p className="m-0 text-text-2">
          รูปตอนส่งมอบ ขับรถไปส่ง หรือเจ้าของมารับที่ฟาร์ม อัปตรงนี้ได้เลย ไม่ต้องเลือกว่าเป็นน้องตัวไหน
          รูปจะขึ้นในหัวข้อ <b className="text-ink">วันส่งมอบ</b> บนหน้าแรก รูปใหม่อยู่บนสุด และมีลายน้ำ Halfmoon ให้อัตโนมัติ
        </p>
        <p className="m-0 text-sm text-text-3">ถ้ามีหน้าเจ้าของใหม่ในรูป ขออนุญาตเจ้าของก่อนลงทุกครั้ง</p>
        <HandoverManager initial={photos} />
      </main>
    </>
  );
}

import Link from "next/link";
import { AdminHeader, Notice, primaryButton } from "@/components/admin/ui";
import { DogList } from "@/components/admin/dog-list";
import { type DogFilter, listDogs } from "@/lib/admin-dogs";
import { requireAdmin } from "@/lib/auth";

export default async function AdminHome({ searchParams }: PageProps<"/admin">) {
  await requireAdmin();
  const params = await searchParams;
  const filterIds: DogFilter[] = ["puppies", "family", "parent"];
  const filter = filterIds.find((f) => f === params.c) ?? null;
  const dogs = await listDogs(filter);

  const filters: { id: DogFilter | null; label: string }[] = [
    { id: null, label: "ทั้งหมด" },
    { id: "puppies", label: "ลูกสุนัข" },
    { id: "family", label: "ครอบครัว Halfmoon" },
    { id: "parent", label: "พ่อแม่พันธุ์" },
  ];

  return (
    <>
      <AdminHeader />
      <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6">
        {params.password === "changed" && <Notice>เปลี่ยนรหัสผ่านเรียบร้อยแล้ว</Notice>}
        {params.deleted === "1" && <Notice>ลบข้อมูลเรียบร้อยแล้ว</Notice>}

        <Link
          href="/admin/help"
          className="flex min-h-12 items-center justify-between gap-3 rounded-2xl bg-accent-soft px-4 py-3 text-[15px] font-semibold text-ink"
        >
          วิธีเพิ่มน้อง อัปโหลดรูป และเปลี่ยนสถานะ
          <span className="shrink-0 underline underline-offset-4">ดูวิธีใช้</span>
        </Link>

        <Link
          href="/admin/handover"
          className="flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-[15px] font-semibold text-ink"
        >
          รูปวันส่งมอบ (อัปรูปได้เลย ไม่ต้องเลือกน้อง)
          <span className="shrink-0 underline underline-offset-4">จัดการรูป</span>
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-heading m-0 text-3xl font-bold">สุนัขทั้งหมด</h1>
          <Link href={`/admin/dogs/new${filter === "parent" ? "?c=parent" : ""}`} className={primaryButton}>
            + เพิ่มสุนัข
          </Link>
        </div>

        <nav aria-label="กรองตามหมวด" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {filters.map((f) => {
            const active = f.id === filter;
            return (
              <Link
                key={f.label}
                href={f.id ? `/admin?c=${f.id}` : "/admin"}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-[15px] font-semibold ${
                  active ? "bg-black text-white" : "bg-white text-black ring-1 ring-border"
                }`}
              >
                {f.label}
              </Link>
            );
          })}
        </nav>

        {dogs.length === 0 && <p className="text-text-2">ยังไม่มีข้อมูลในหมวดนี้</p>}

        <DogList dogs={dogs} />
      </main>
    </>
  );
}

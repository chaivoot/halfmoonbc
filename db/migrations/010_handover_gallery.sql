-- Handover-day photos that aren't tied to a particular dog: the owner uploads
-- them straight into the วันส่งมอบ section from /admin/handover.
create table handover_photos (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null,       -- full Vercel Blob URL
  watermarked boolean not null default false,
  created_at timestamptz not null default now()
);
create index handover_photos_created_idx on handover_photos (created_at desc);

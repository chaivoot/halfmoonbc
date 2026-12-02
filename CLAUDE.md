@AGENTS.md

# Halfmoon Border Collie Thailand - Project Brief for Claude Code

เว็บไซต์ใหม่ของฟาร์มสุนัขพันธุ์บอร์เดอร์คอลลี่ Halfmoon Border Collie Thailand (โปรเจคของ Hero Pet Farm, จ.ระนอง)
แทนที่เว็บเดิมบน Google Sites: https://sites.google.com/view/halfmoonbordercolliethailand

ไฟล์อ้างอิงดีไซน์: `docs/design-reference.dc.html` (mockup หน้าแรก ใช้ดูโครงหน้า สี ข้อความ ไม่ใช่โค้ด production)

---

## 1. Workflow (ต้องทำตามทุกครั้ง)

- ทำงานทั้งหมดใน Claude sandbox เจ้าของโปรเจคไม่เขียนโค้ดบนเครื่องตัวเอง
- ทุกการเปลี่ยนแปลง: commit, push และ merge เข้า `main` ทุกครั้ง
- Vercel เชื่อมกับ repo และ auto-deploy จาก `main` (ตั้งค่าผ่าน Vercel GUI ไม่ใช้ CLI)
- ห้ามเดา ถ้าไม่แน่ใจเรื่องไหน (ข้อมูลฟาร์ม, ราคา, การตั้งค่า) ให้ถามก่อน
- หลัง deploy ให้บอกว่าควรเช็คอะไรบน production
- ข้อความภาษาไทยบนเว็บ: ไม่ใช้ em dash (—) ใช้ hyphen (-) แทน และไม่ใช้อัญประกาศพร่ำเพรื่อ

## 2. Tech stack (ถ้าจะเปลี่ยนให้ถามก่อน)

- Next.js (App Router) + TypeScript + Tailwind CSS
- Neon Postgres (ข้อมูลสุนัข) ต่อผ่าน Vercel integration, driver `postgres` (`src/lib/db.ts`)
- Vercel Blob (รูปที่อัปจาก admin)
- ล็อกอิน admin: เขียนเอง (`src/lib/auth.ts`) scrypt + session ใน DB, cookie httpOnly
- Deploy: Vercel
- รูป: ใช้ `next/image`, ย่อรูปฝั่ง client ก่อนอัปโหลด (กว้างสุด ~1600px, WebP/JPEG) เพราะเพื่อนจะอัปจากมือถือ

ขั้นที่เจ้าของโปรเจคต้องทำเอง (ให้ Claude Code บอกทีละขั้นเมื่อถึงเวลา):
1. เชื่อม Neon กับโปรเจคใน Vercel (Storage tab) - ทำแล้ว ค่า `DATABASE_URL` ฯลฯ ถูกใส่ใน Vercel env อัตโนมัติ ห้าม commit
2. Import repo เข้า Vercel และใส่ Environment Variables
3. สร้าง Vercel Blob store และเชื่อมกับโปรเจค (ก่อนทำหน้า admin)

## 3. Design

### สี (Warm ivory: ครีม-ทราย-ดำ เจ้าของเลือกแทนโทนเหลืองเดิม)
Token อยู่ใน `@theme` ของ `src/app/globals.css` ใช้เป็น class เช่น `bg-accent`, `text-accent-text`
| Token | Hex | ใช้กับ |
|---|---|---|
| accent | `#ECE0D0` | พื้น hero, ราคาและปุ่มบนพื้นดำ, ป้ายสถานะว่าง |
| accent-soft | `#F3EBDF` | tag/chip, กล่องข้อความจากเจ้าของ |
| accent-text | `#7A5A3A` | eyebrow label บนพื้นสว่าง (คอนทราสต์ 4.8:1 ขึ้นไป) |
| black | `#141414` | ปุ่มหลัก, ส่วน About/Contact, ลิงก์ |
| ink | `#0B0B0B` | หัวข้อ, footer, กล่องราคา |
| card-dark | `#262626` | การ์ดบนพื้นดำ |
| bg | `#F7F3EE` | พื้นหลังหลัก (warm ivory) |
| surface | `#FFFFFF` | การ์ด, section สลับ |
| border | `#E6DDD0` | เส้นขอบ |
| text-2 | `#463E37` | เนื้อความรอง |
| text-3 | `#675D54` | caption |

icon, apple-icon, favicon และ opengraph-image ใน `src/app/` ทำใหม่เป็นพื้นทราย `#ECE0D0` แล้ว

ไม่มีโลโก้ ใช้ wordmark ตัวอักษร: "Halfmoon" (ตัวหนา) + "BORDER COLLIE THAILAND" (ตัวเล็ก letter-spacing กว้าง)

### ฟอนต์ (Google Fonts)
- หัวข้อ: Bai Jamjuree 600/700
- เนื้อความ: IBM Plex Sans Thai 400/500/600

### หลักการ
- Mobile-first (ลูกค้าส่วนใหญ่มาจาก Facebook/LINE บนมือถือ)
- ปุ่มแตะได้สูงอย่างน้อย 44px, ไอคอนเป็น inline SVG แบบเส้น ไม่ใช้ emoji
- ปุ่ม LINE ต้องเห็นตลอด (ใน header และควรมีปุ่มลอยบนมือถือ)

## 4. หน้าเว็บสาธารณะ (หน้าเดียว scroll + anchor)

ลำดับ section (ข้อความจริงอยู่ใน `design-reference.dc.html`):
1. Header sticky: wordmark, เมนู (เกี่ยวกับฟาร์ม / พ่อแม่พันธุ์ / ลูกสุนัข / ครอบครัว Halfmoon / วันส่งมอบ / คำถามที่พบบ่อย), ปุ่ม ทัก LINE
2. Hero (พื้นเหลือง): หัวข้อ, จุดขาย (เพดดิกรี FCI, วัคซีน 2 เข็ม, ฝึกพื้นฐาน), ปุ่ม LINE + ดูพ่อแม่พันธุ์, badge จดทะเบียนฟาร์มกับสมาคมฯ
3. Trust strip 4 ช่อง: FCI / DNA / 2 เข็ม / LINE กลุ่ม
4. About (พื้นดำ): Hero Pet Farm ก่อตั้ง พ.ศ. 2566, จดทะเบียนกับสมาคมพัฒนาพันธุ์สุนัขแห่งประเทศไทย (ขึ้นตรงกับ FCI), ฟาร์มในตัวเมืองระนอง อากาศเย็นสบาย ไม่มีฝุ่น PM 2.5
5. พ่อแม่พันธุ์: การ์ดดึงจาก DB (category = parent)
6. ลูกสุนัข (`#puppies`): แกลเลอรีน้องที่ยังอยู่ฟาร์ม (ว่าง / จองแล้ว) พร้อมปุ่มดูเฉพาะน้องที่ว่าง แล้วต่อด้วยสิ่งที่ลูกสุนัขจะได้รับ + รายการฝึก 9 ข้อ
7. ขั้นตอนรับน้อง 4 ขั้น + กล่องราคา
8. ครอบครัว Halfmoon (`#family`): น้องที่ย้ายบ้านแล้ว (status = homed) แสดงรูปจากเจ้าของใหม่ จังหวัด ข้อความจากเจ้าของ และ IG ของน้องให้ลูกค้าทักไปถามได้ กดมีบ้านแล้วในหลังบ้าน น้องย้ายมาหัวข้อนี้อัตโนมัติ
8.1 วันส่งมอบ (`#handover`): ตารางรูปวันส่งมอบทุกรูป ทั้งรูปที่อัปตรงใน `/admin/handover` (ตาราง `handover_photos` ไม่ผูกกับน้อง) และรูปน้องที่ติ๊ก dog_photos.is_handover เรียงใหม่สุดก่อน แสดง 8 รูปแรกแล้วมีปุ่มดูทั้งหมด แตะรูปไปหน้าน้อง
9. FAQ แบบ accordion
10. ติดต่อ: โทร, LINE, Facebook, Instagram, Google Maps
11. Footer

### ข้อมูลฟาร์ม (จากเว็บเดิม)
- โทร: 091-826-8488 (คุณเข็ม) -> `tel:+66918268488`
- LINE: @HalfmoonBordercollie -> https://line.me/R/ti/p/@375wobeo
- Facebook: Halfmoon BorderCollie Thailand -> https://www.facebook.com/HalfMoon.BorderCollie
- Instagram: @halfmoonbordercollie -> https://instagram.com/halfmoonbordercollie
- ราคาเริ่มต้น 35,000 บาท, มัดจำเริ่มต้น 5,000 บาท
- ส่งมอบเมื่ออายุ 2 เดือน, ส่งฟรีกรุงเทพฯ และปริมณฑล, ต่างจังหวัดตามตกลง
- เยี่ยมฟาร์มได้หลังน้องได้วัคซีนครบ 2 เข็ม, ระหว่างนั้นวิดีโอคอลได้

### พ่อแม่พันธุ์ (seed data)
| ชื่อ | ชื่อไทย | เพศ | สี | คำอธิบาย |
|---|---|---|---|---|
| Halfmoon | ฮาฟมูน | ผู้ | Blue Merle (บลูเมิร์ล) | สุนัขตัวแรกของบ้าน น่ารัก เรียบร้อย ขี้อ้อน กินจุ สายประกวด ขนยาวสวยงาม เข้ากับเด็กๆ และน้องหมาตัวใหม่ได้ง่าย |
| Dakota | ดาโคด้า | ผู้ | Tri Color (ไตรคัลเลอร์) | สุดหล่อขี้อ้อน สาย Agility ทรงสปอร์ต แข็งแรง Active ชอบวิ่งเล่น พลังงานสูง เรียนรู้ไว คว้ารางวัลมาให้บ้านมากมาย |
| Mona | โมนา | เมีย | Black & White (ขาวดำ) | สาวที่เต็มไปด้วยความสามารถ สายถ่ายรูปคาเฟ่ ฝึกท่านั่ง หมอบ คลาน วิ่ง Agility จนได้รางวัล เรียบร้อย ใจดี สุขุม เฟรนลี่ เข้ากับเด็กง่าย |
| Cynthia | ซินเทีย | เมีย | Black & White (ขาวดำ) | ตัวเล็ก น่ารัก พกพาง่าย วิ่งตัวเบาเหมือนนินจา ชอบเล่น Agility |
| Dior | ดิออ | เมีย | Tri Merle (ไตรเมิร์ล) | สายคาเฟ่ เรียบร้อย ขี้อ้อน อยู่เป็น นิสัยเฟรนลี่ รักเด็ก |

### รายการฝึกก่อนส่งมอบ
Early Neurological Stimulation (ENS), การอยู่ในพื้นที่จำกัด, การอยู่ลำพัง, การขับถ่าย, การเล่น, การทานอาหารเม็ด, การทานน้ำจากขวด, การควบคุมอารมณ์, ทดสอบระบบประสาท การมอง การได้ยิน

### FAQ (จากเว็บเดิม)
1. น้องๆ จะได้รับอะไรบ้าง? - ใบเพดดิกรีจากสมาคมฯ, วัคซีน 2 เข็ม, การฝึกพื้นฐาน (รายการด้านบน)
2. ไปดูน้องที่ฟาร์มได้ไหม? - ได้ หลังน้องได้วัคซีนครบ 2 เข็ม เพื่อความปลอดภัย ระหว่างนั้นวิดีโอคอลได้
3. รับน้องได้ตอนไหน ยังไง? - อายุครบ 2 เดือน, ส่งฟรีกรุงเทพฯ และปริมณฑล, ต่างจังหวัดตามตกลง
4. ราคาและมัดจำ? - เริ่มต้น 35,000 บาท, มัดจำเริ่มต้น 5,000 บาท
5. พ่อแม่น้องเป็นยังไง? - ตรวจ DNA ไม่มีโรคทางพันธุกรรม, วัคซีนประจำ, เลี้ยงและฝึกให้อยู่ในสังคม, ดูแลให้จิตใจสดใส, รางวัลประกวดความสวยงาม, รางวัล Agility Dog, นิสัยดี จิตประสาทดี
6. รับน้องไปแล้วมีช่องทางปรึกษาไหม? - มีไลน์กลุ่มผู้ปกครองตั้งแต่รุ่นแรกถึงปัจจุบัน ดึงเข้ากลุ่มทันทีเมื่อส่งมอบ

## 5. ระบบหลังบ้าน (/admin)

ผู้ใช้: เจ้าของฟาร์ม (ไม่ถนัดเทคนิค ใช้มือถือเป็นหลัก) ต้องง่ายที่สุด

### ฟีเจอร์
- ล็อกอินด้วย username `admin` + รหัสผ่าน (admin มีคนเดียว) บังคับเปลี่ยนรหัสตอนล็อกอินครั้งแรก, ล็อกชั่วคราวเมื่อใส่ผิด 10 ครั้งใน 15 นาที
- ลืมรหัส: รีเซ็ตผ่านอีเมล (ยังไม่ได้ทำ รออีเมลจากเจ้าของ ตาราง `admins` มีช่อง `email` เผื่อไว้แล้ว)
- รายการสุนัขทั้งหมด กรองตามหมวด
- เพิ่ม / แก้ไข / ซ่อน / ลบ สุนัข
- อัปโหลดหลายรูปพร้อมกันจากมือถือ (ถ่ายรูปหรือเลือกจากคลัง), เลือกรูปปก, ลากเรียงลำดับ
- เปลี่ยนสถานะได้ในคลิกเดียว (ว่าง / จองแล้ว / มีบ้านแล้ว)
- หน้าเว็บอัปเดตทันทีหลังบันทึก (revalidate)

### Data model (เสนอ)
`dogs`
- id (uuid), name, name_th, sex (male/female), color
- category: `parent` | `newborn` (newborn = ลูกสุนัขทุกตัว; young/adult เลิกใช้แล้วใน migration 007)
- status: `available` | `reserved` | `homed` | null (null สำหรับพ่อแม่พันธุ์) ลูกสุนัขที่ homed = ครอบครัว Halfmoon
- instagram (handle ไม่มี @), province, owner_message: ข้อมูลครอบครัว Halfmoon
- description, tags (text[]), birth_date (nullable), litter (nullable, ชื่อครอก)
- is_published (bool), sort_order (int), created_at, updated_at

`dog_photos`
- id, dog_id (fk), storage_path, is_cover (bool), sort_order, is_handover (bool, รูปวันส่งมอบ: แสดงในหัวข้อวันรับน้องกลับบ้านของหน้าน้อง และหัวข้อ วันส่งมอบ ในหน้าแรก ต่อจากครอบครัว Halfmoon)

Security: ไม่มี RLS เพราะ DB เข้าถึงได้จาก server เท่านั้น หน้า public query เฉพาะ `is_published = true` ทุกหน้า admin และทุก server action ต้องเรียก `requireAdmin()` เอง (server action เป็น endpoint สาธารณะ เช็คที่ layout อย่างเดียวไม่พอ)
อัปโหลดรูป: browser ย่อรูปแล้วอัปตรงไป Vercel Blob (store แบบ public) ผ่าน token จาก `/api/admin/upload` แล้วค่อยบันทึก URL ลง DB ด้วย `addPhotosAction`

Migrations: ไฟล์ SQL ใน `db/migrations/` รันอัตโนมัติก่อน `next build` (`scripts/migrate.mjs`) แต่ละไฟล์รันครั้งเดียว ห้ามแก้ไฟล์ที่ apply แล้ว ให้เพิ่มไฟล์ใหม่แทน
`dog_photos.storage_path` เป็น path ใน `public/` (รูปจากเว็บเดิม) หรือ URL เต็มของ Vercel Blob
ลายน้ำ: รูปลูกสุนัข (ทุกตัวที่ไม่ใช่พ่อแม่พันธุ์) มีลายน้ำ "Halfmoon" จางๆ กลางภาพ (พ่อแม่พันธุ์ไม่มี) browser ใส่ตอนอัปโหลด (`src/lib/prepare-photo.ts`) และ `scripts/watermark.mjs` ใส่ให้รูปที่ `dog_photos.watermarked = false` ทุกครั้งที่ build (ต้องมี `BLOB_READ_WRITE_TOKEN` ตอน build)

### Phase 2 (ยังไม่ยืนยัน ถามเจ้าของก่อนทำ)
- แก้ราคา, FAQ, ข้อความหน้าแรกจาก admin (ตาราง `site_settings`)

## 6. SEO / Local

- Metadata ภาษาไทย, OG image, `lang="th"`
- JSON-LD: `LocalBusiness` (ระนอง), `FAQPage`
- sitemap.xml, robots.txt
- คีย์เวิร์ดหลัก: บอร์เดอร์คอลลี่, ฟาร์มบอร์เดอร์คอลลี่, ลูกสุนัขบอร์เดอร์คอลลี่ ระนอง, border collie thailand
- ทำแล้ว: metadata/keywords ใน `src/lib/site.ts` (`seo`), JSON-LD ใน `src/components/json-ld.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, OG image และ icon เป็นไฟล์ใน `src/app/`
- โดเมนจริง: https://halfmoonbordercollie.com (จดผ่าน Vercel/Name.com, www redirect ไป apex โดย Vercel) `halfmoonbc.vercel.app` redirect มาที่โดเมนจริงใน `next.config.ts`
- URL หลักมาจาก `siteUrl` (ใช้ `VERCEL_PROJECT_PRODUCTION_URL` อัตโนมัติ, fallback เป็นโดเมนจริง) หรือตั้ง `NEXT_PUBLIC_SITE_URL` บังคับได้
- FAQ ใน JSON-LD ต้องตรงกับที่แสดงบนหน้าเว็บเสมอ (ใช้ `faqs` ชุดเดียวกัน)
- หน้าของน้องแต่ละตัว `/dogs/[slug]` (`src/app/dogs/[slug]/page.tsx`): มีเฉพาะน้องที่ published และมี `slug` ซึ่งสร้างจากชื่อภาษาอังกฤษตอนบันทึกครั้งแรก (`ensureSlug` ใน `src/app/admin/actions.ts`) และไม่เปลี่ยนแม้เปลี่ยนชื่อ ทุกหน้าอยู่ใน `sitemap.xml` อัตโนมัติ
- เมนูและ footer ใช้ร่วมกันทุกหน้าสาธารณะ (`Header`, `SiteFooter`) ลิงก์เมนูเป็น `/#section` เพื่อให้ใช้ได้จากทุกหน้า

## 7. ข้อมูลที่ยังขาด (ถามเจ้าของ อย่าเดา)

- รูปจริง: พ่อแม่พันธุ์, ลูกสุนัข, บรรยากาศฟาร์ม, ใบรับรองสมาคมฯ
- ที่อยู่ / พิกัดฟาร์มสำหรับ Google Maps
- อีเมลสำหรับรีเซ็ตรหัสผ่าน admin

## 8. ลำดับงาน

1. Scaffold Next.js + Tailwind + design tokens, push + merge main, ต่อ Vercel
2. หน้าสาธารณะแบบ static ตามดีไซน์ (ใช้ placeholder รูป)
3. ต่อ Neon: schema, seed พ่อแม่พันธุ์ 5 ตัว และรูปแกลเลอรีจากเว็บเดิม
4. ดึงข้อมูลพ่อแม่พันธุ์และแกลเลอรีจาก DB
5. หน้า /admin: login, CRUD, อัปโหลดรูป
6. SEO + schema
7. ทดสอบบนมือถือ, ส่งคู่มือสั้นๆ วิธีอัปโหลดให้เจ้าของฟาร์ม
   - คู่มืออยู่ที่ `/admin/help` (`src/app/admin/help/page.tsx`) เปิดได้โดยไม่ต้องล็อกอิน ภาพหน้าจออยู่ใน `public/admin-help/` ถ้าหน้า admin เปลี่ยนให้อัปเดตคู่มือด้วย

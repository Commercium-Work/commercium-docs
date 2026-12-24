# Commercium User Docs

คู่มือการใช้งานระบบหลังบ้านและหน้าร้าน **Commercium** ภาษาไทย ควบคู่กับวิดีโอสาธิตบน YouTube (`@commercium-th`) และใช้เป็นแหล่งคำตอบสำหรับ AI Chat ทั้งหน้าเว็บ (`sales_kb`) และหน้าพอร์ทัล (`support_kb`)

## โครงสร้างหน้าคู่มือ
ทุกหน้าคู่มือที่ต้องการซิงค์เข้า AI Chat จะระบุข้อมูลใน frontmatter (`kb`, `kb_id`, `kb_category`, `questions`, `keywords`, `short_answer`, `video`, `addon`) โดยใช้ `kb_id` ขึ้นต้นด้วย `doc:` เพื่อไม่ให้ทับรายการที่เก็บเฉพาะใน D1 (ราคา, การต่ออายุ, ใบเสร็จ, Ticket)

## การทำงานในเครื่อง (Docker)
```bash
docker compose up
```
เปิดดูได้ที่ `http://localhost:4322`

## การตรวจสอบและสร้างไฟล์ซิงค์ KB
```bash
node scripts/sync-kb.mjs --check
npm run build
node scripts/check-links.mjs
node scripts/sync-kb.mjs --out kb-sync.sql
```

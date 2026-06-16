# Plan: Smart-Fountain Marketing Website (Full-Stack)

Xây dựng hệ thống web marketing đầy đủ theo đặc tả. Để **thử nghiệm nhanh với chi phí $0**, kiến trúc được đơn giản hóa: **một repo Next.js duy nhất** (App Router + Route Handlers thay thế NestJS), database **Supabase free tier** (PostgreSQL), media **Cloudinary free tier**, deploy **Vercel Hobby** (free). Sẽ nâng lên NestJS riêng biệt sau khi prototype chạy ổn.

---

## Tech Stack (Prototype / Free Tier)

| Thành phần | Giải pháp | Ghi chú |
|---|---|---|
| **Framework** | Next.js 15 (App Router, React 19) | Frontend + API Route Handlers trong cùng 1 repo |
| **Styling** | TailwindCSS v4 + Shadcn/ui + Framer Motion | Dark mode, glassmorphism, glow effects |
| **Database** | Supabase PostgreSQL (free: 500MB) | Kết nối qua Prisma ORM |
| **ORM** | Prisma | Schema: Lead, DesignTemplate, Project, Post |
| **Media** | Cloudinary free tier (25GB) | Ảnh dự án, video Hero, ảnh bìa blog |
| **Admin auth** | Single password lưu trong `.env` + `next-auth` Credentials provider | Đủ dùng cho giai đoạn thử nghiệm |
| **Deploy** | Vercel Hobby (free) | Auto CI/CD từ GitHub push |
| **Sitemap / SEO** | Next.js `app/sitemap.ts` + `generateMetadata` | Dynamic metadata cho blog & dự án |

---

## Steps

1. **Khởi tạo dự án** — Tạo một repo Next.js duy nhất (`create-next-app`), cài dependencies: `tailwindcss`, `@shadcn/ui`, `framer-motion`, `prisma`, `@prisma/client`, `next-auth`, `cloudinary`. Tạo `.env.local` với các biến: `DATABASE_URL` (Supabase), `CLOUDINARY_*`, `ADMIN_PASSWORD`, `NEXTAUTH_SECRET`.

2. **Cấu hình Prisma + Supabase** — Viết `prisma/schema.prisma` với 4 model: `Lead`, `DesignTemplate`, `Project`, `Post`; chạy `prisma migrate deploy` lên Supabase free PostgreSQL. Tạo `lib/prisma.ts` singleton client.

3. **Xây dựng Design System & Layout** — Tạo `RootLayout` với:
   - Glassmorphism navbar (sticky, blur backdrop, logo + menu: Trang chủ / Dự án / Sản phẩm / Blog / Báo giá).
   - Footer gradient với thông tin liên hệ, Zalo/Facebook link, copyright.
   - Global CSS: biến màu `--cyan: #06b6d4`, `--pink: #ec4899`, `--bg: #09090b`; class tiện ích `.glow-cyan`, `.glass`, `.gradient-border`.
   - Font: `Inter` (body) + `Montserrat` (heading) qua `next/font/google`.
   - Component dùng chung: `GlowCard`, `GradientBadge`, `SectionHeading`, `AnimatedCTA`.

4. **Xây dựng Trang Chủ (`/`)** — Gồm 4 section:
   - **Hero**: Video background fullscreen (Cloudinary stream) + overlay tối + 2 nút CTA bouncing (Framer Motion `animate={{ y: [0, -8, 0] }}`): **[Nhận Báo Giá Trọn Gói]** và **[Xem Dự Án Thực Tế]**.
   - **Công nghệ & Kỹ thuật** *(thay thế "Nguyên lý hoạt động")*: Trình bày theo dạng **3 cột Feature Card** scroll-driven (Framer Motion `useInView`), tập trung vào lợi ích và công nghệ **theo góc độ marketing**, không lộ cơ chế nội bộ. Ví dụ: *"Điều khiển không dây qua App"*, *"Hệ thống LED RGB 16 triệu màu đồng bộ nhạc"*, *"Lập trình kịch bản tự động theo giờ"*. Mỗi card có icon SVG phát sáng, tiêu đề ngắn và 1-2 dòng mô tả lợi ích.
   - **Dự án nổi bật**: Horizontal Scroll Carousel tự động 3 công trình tiêu biểu (lấy từ DB), mỗi card: ảnh nền, tên dự án, badge loại hình, overlay gradient.
   - **Gói dịch vụ**: Grid 3 cột (Bán lẻ thiết bị | Mẫu sẵn có | Thiết kế trọn gói A-Z). Cột giữa-phải có nhãn "Phổ biến nhất" với viền glow gradient phát sáng.

5. **Xây dựng Thư Viện Dự Án — Project Gallery (`/du-an`):**
   - Masonry grid gallery công trình đã hoàn thiện, fetch ISR (`revalidate: 60`) từ Route Handler `/api/projects`.
   - Mỗi thẻ: ảnh WebP (Cloudinary), tên, địa điểm, loại hình, năm.
   - Filter theo loại hình + năm với Framer Motion layout animation.
   - Click mở **Lightbox modal**: bộ ảnh full-size + video nhúng (YouTube hoặc Cloudinary) + mô tả + thông số hiển thị dạng badge (diện tích, số vòi, loại LED) — **không đưa sơ đồ kỹ thuật hay nguyên lý**.

6. **Xây dựng Module Blog / Bài Viết (`/blog`):**
   - **`/blog`**: Grid card bài viết — ảnh bìa, tiêu đề, tóm tắt, tag, ngày đăng, thời gian đọc. Nút Load More (phân trang cursor-based).
   - **`/blog/[slug]`**: Layout đọc bài — Typography tối ưu, Table of Contents sticky (auto từ heading), Related Posts cuối trang, `generateMetadata` động (OG image, Article schema).
   - Nội dung lưu dạng HTML richtext trong cột `content` (PostgreSQL Text).
   - Chủ đề gợi ý: Xu hướng thiết kế nhạc nước, Vật liệu & công nghệ LED, Case study dự án, Mẹo bảo trì, Ý tưởng tiểu cảnh.

7. **Xây dựng Multi-step Quote Calculator (`/bao-gia`):**
   - Progress Bar đầu form (3 bước).
   - Bước 1: Chọn hình thức (Lắp mẫu có sẵn / Thiết kế riêng).
   - Bước 2: Chọn kích thước mặt bằng (< 5m² / 5–20m² / > 20m²).
   - Bước 3: Nhập Họ tên, Số điện thoại/Zalo, Địa chỉ.
   - Submit → `POST /api/leads` (Route Handler) → tính `estimatedCost` → lưu DB → redirect `/cam-on`.

8. **Xây dựng Trang Mẫu Sản Phẩm (`/san-pham`):**
   - Grid card `DesignTemplate`, ISR `revalidate: 60`.
   - Mỗi card: ảnh WebP, tên mẫu, mô tả ngắn, `basePrice` hiển thị dạng "Từ X.XXX.000đ", nút "Báo giá mẫu này" (prefill form `/bao-gia`).

9. **Xây dựng API Route Handlers (`/app/api/`):**
   - `POST /api/leads` — Tính giá sơ bộ, lưu Lead vào DB.
   - `GET /api/leads` — (Admin) Danh sách Lead, filter theo status.
   - `PATCH /api/leads/[id]` — (Admin) Cập nhật status.
   - `GET /api/projects` + `POST/PATCH/DELETE /api/projects/[id]` — Quản lý dự án.
   - `GET /api/templates` + `POST/PATCH/DELETE /api/templates/[id]` — Quản lý mẫu.
   - `GET /api/posts` + `GET /api/posts/[slug]` + `POST/PATCH/DELETE /api/posts/[id]` — Quản lý blog.
   - `POST /api/upload` — Upload ảnh/video lên Cloudinary, trả về URL.
   - `POST|GET /api/auth/[...nextauth]` — `next-auth` Credentials provider (xác thực admin bằng `ADMIN_PASSWORD` trong `.env`).

10. **Trang Admin (`/admin`)** — Bảo vệ bằng Next.js Middleware kiểm tra `next-auth` session. Gồm 4 tab:
    - **Leads**: Bảng Lead, badge status màu, nút chuyển trạng thái `PENDING → CONTACTED → DONE`.
    - **Dự án**: Danh sách + form thêm/sửa/xoá Project (upload ảnh nhiều file lên Cloudinary qua `/api/upload`).
    - **Blog**: Danh sách bài + nút tạo mới/sửa → editor `TipTap` (dark mode), toggle Publish/Draft, upload ảnh bìa.
    - **Mẫu sản phẩm**: Danh sách + form thêm/sửa/xoá DesignTemplate.

11. **SEO & Deploy:**
    - `app/sitemap.ts`: merge URL tĩnh + slug bài viết + id dự án (fetch từ DB).
    - `app/robots.ts`: chặn crawl `/admin`.
    - `generateMetadata` dynamic cho `/blog/[slug]` và `/du-an/[id]`.
    - `next/image` + Cloudinary loader cho tất cả ảnh (tự nén WebP/AVIF).
    - `vercel.json`: security headers cơ bản (X-Frame-Options, X-Content-Type-Options).
    - Push lên GitHub → Vercel tự deploy (CI/CD miễn phí, Hobby plan).

---

## Free-Tier Resource Map

| Dịch vụ | Giới hạn free | Đủ dùng cho prototype? |
|---|---|---|
| **Vercel Hobby** | 100GB bandwidth/tháng, serverless functions | ✅ Dư dùng giai đoạn test |
| **Supabase free** | 500MB DB, 2 projects, 5GB bandwidth | ✅ Đủ cho vài trăm bản ghi Lead/Post/Project |
| **Cloudinary free** | 25GB storage, 25GB bandwidth/tháng | ✅ Đủ cho ~500–1000 ảnh |
| **next-auth** | Self-hosted, miễn phí | ✅ |

## Further Considerations (Nâng cấp sau khi prototype ổn)

1. **Tách backend**: Khi traffic tăng, tách Route Handlers thành NestJS riêng trên Render free tier (0.5 CPU, 512MB RAM — đủ cho SMB nhỏ).
2. **Nâng cấp auth**: Thêm role-based access control (RBAC) khi có nhiều admin/editor.
3. **Sitemap tự động ping**: Sau khi publish bài viết mới, ping Google Search Console API để index nhanh hơn.
4. **Cloudinary tối ưu**: Dùng Cloudinary transformation URL (`f_auto,q_auto,w_800`) để tự nén ảnh đúng kích thước — không cần xử lý phía server.
5. **Office 365**: Có thể dùng thay Gmail SMTP nếu muốn gửi email từ domain doanh nghiệp (cấu hình SMTP relay qua Exchange Online).

## Backlog (Triển khai sau)

- **[NOTIFY-1] Telegram Bot notify Lead mới**: Khi có Lead submit form, gửi tin nhắn tức thì qua Telegram Bot API về điện thoại. Setup ~5 phút, miễn phí. Thêm vào `POST /api/leads` sau khi lưu DB xong.
- **[NOTIFY-2] Gmail SMTP notify Lead mới**: Gửi email tóm tắt thông tin Lead về hộp thư qua Nodemailer + Gmail SMTP (Google One App Password). Dự phòng khi Telegram không nhận được.
- **[NOTIFY-3] Tổng hợp**: Có thể bật cả hai song song — Telegram để phản hồi nhanh, Gmail để lưu hồ sơ lâu dài.

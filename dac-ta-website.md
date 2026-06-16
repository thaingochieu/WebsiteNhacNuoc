# Đặc Tả Website — Smart Fountain

> Tài liệu mô tả toàn bộ nội dung, cấu trúc trang và các thành phần của website **Smart Fountain** — chuyên thiết kế & thi công hệ thống nhạc nước thông minh.

---

## 1. Tổng Quan

| Mục | Nội dung |
|---|---|
| **Tên thương hiệu** | Smart Fountain |
| **Lĩnh vực** | Thiết kế & thi công hệ thống nhạc nước thông minh (Musical Fountain) tại Việt Nam |
| **Mục tiêu website** | Marketing & lead generation — thu hút khách hàng tiềm năng, giới thiệu dịch vụ, nhận yêu cầu báo giá |
| **Ngôn ngữ** | Tiếng Việt |
| **Tech Stack** | Next.js 15 (App Router) · TypeScript · TailwindCSS v4 · Prisma ORM · Supabase PostgreSQL · Cloudinary |
| **Deployment** | Vercel (frontend) · Supabase (database) · Cloudinary (media) |
| **Design Style** | Tailwind UI — nền trắng, soft gradient blobs, typography clean, accent blue-600 |

---

## 2. Cấu Trúc Trang

```
/ (Trang chủ)
├── /du-an          — Thư viện dự án thực tế
├── /san-pham       — Mẫu thiết kế sẵn có
├── /blog           — Blog & kiến thức
│   └── /blog/[slug]  — Chi tiết bài viết
├── /bao-gia        — Form nhận báo giá (3 bước)
├── /cam-on         — Trang cảm ơn sau khi gửi form
└── /admin          — Khu vực quản trị (yêu cầu đăng nhập)
    ├── /admin/login
    ├── /admin/leads       — Quản lý yêu cầu báo giá
    ├── /admin/projects    — Quản lý dự án
    ├── /admin/templates   — Quản lý mẫu sản phẩm
    └── /admin/blog        — Quản lý bài viết
```

---

## 3. Trang Chủ (`/`)

Trang chủ gồm 4 section xếp theo thứ tự từ trên xuống:

### 3.1 Hero Section
**Vị trí:** Đầu trang, chiếm toàn màn hình
**Phong cách:** Nền trắng + 2 gradient blob xanh nhạt ở góc trên-trái và dưới-phải

| Thành phần | Nội dung |
|---|---|
| **Badge thông báo** | *"Hệ thống nhạc nước công nghệ cao — thiết kế & thi công trọn gói. [Xem dự án →]"* |
| **Tiêu đề chính** | *"Thiết Kế & Thi Công Nhạc Nước Thông Minh"* |
| **Mô tả phụ** | *"LED RGB 16 triệu màu đồng bộ âm nhạc. Điều khiển không dây qua ứng dụng. Thiết kế theo yêu cầu — lắp đặt trọn gói từ A đến Z."* |
| **CTA chính** | Nút `[Nhận Báo Giá Miễn Phí]` → `/bao-gia` |
| **CTA phụ** | Link `Xem dự án thực tế →` → `/du-an` |
| **Thống kê** | 3 chỉ số: `50+ Công Trình Hoàn Thành` · `8+ Năm Kinh Nghiệm` · `100% Bảo Hành Đầy Đủ` |

---

### 3.2 Tech Features Section — "Được trang bị công nghệ tiên tiến"
**Vị trí:** Sau Hero
**Bố cục:** Grid 3 cột (desktop), 1 cột (mobile)
**Badge:** *"Công nghệ & kỹ thuật"*

6 tính năng công nghệ, mỗi item gồm: icon, tag kỹ thuật (mono), tiêu đề, mô tả ngắn.

| # | Icon | Tiêu đề | Mô tả |
|---|---|---|---|
| 1 | Smartphone | Điều khiển qua App | Quản lý toàn bộ hệ thống từ điện thoại — bật/tắt, chọn nhạc, cài lịch tự động. |
| 2 | Palette | LED RGB 16 triệu màu | Hệ thống đèn LED cao cấp đồng bộ theo nhịp nhạc, tạo hiệu ứng ánh sáng đỉnh cao. |
| 3 | Clock | Kịch bản tự động | Lập trình lịch phun nước tự động theo giờ, ngày trong tuần hoặc sự kiện đặc biệt. |
| 4 | Zap | Đồng bộ âm nhạc | Phân tích nhịp điệu thời gian thực — vòi nước và đèn LED chuyển động theo từng beat. |
| 5 | Wifi | Kết nối không dây | WiFi tích hợp, không cần đi dây điều khiển phức tạp, dễ dàng mở rộng quy mô. |
| 6 | Shield | Chuẩn IP68 | Linh kiện đạt chuẩn chống nước, chống bụi IP68 — hoạt động ổn định mọi thời tiết. |

---

### 3.3 Featured Projects Section — "Dự án nổi bật"
**Vị trí:** Sau Tech Features
**Nền:** `bg-gray-50` (xám nhạt)
**Badge:** *"Công trình tiêu biểu"*
**Bố cục:** Grid 3 cột ảnh (desktop), scroll ngang (mobile)

Hiển thị tối đa 3 dự án tiêu biểu được đánh dấu `isFeatured = true` trong database.
Mỗi thẻ dự án gồm: ảnh thumbnail, hover overlay với tên dự án, địa điểm, danh mục, năm.

> **Dữ liệu mẫu** (khi chưa có dữ liệu thật):
> - *Đài Phun Nước Biệt Thự Thảo Điền* — Quận 2, TP.HCM (2024)
> - *Nhạc Nước Resort Phú Quốc* — Phú Quốc, Kiên Giang (2024)
> - *Tiểu Cảnh Nhạc Nước Shophouse* — Bình Dương (2025)

**Liên kết:** `[Xem tất cả →]` → `/du-an`

---

### 3.4 Service Packages Section — "Lựa chọn phù hợp với bạn"
**Vị trí:** Sau Featured Projects
**Badge:** *"Gói dịch vụ"*
**Bố cục:** Grid 3 cột, gói giữa được highlight với `ring-2 ring-blue-600`

| # | Tên gói | Giá từ | Mô tả | Tính năng chính |
|---|---|---|---|---|
| 01 | **Bán Lẻ Thiết Bị** *(Tự lắp đặt)* | 5.000.000đ | Cung cấp thiết bị chính hãng, hỗ trợ hướng dẫn lắp đặt | Thiết bị điều khiển · Vòi phun · LED IP68 · Hỗ trợ online · BH 12 tháng |
| 02 | **Mẫu Sẵn Có** *(Lắp đặt nhanh)* ⭐ | 15.000.000đ | Chọn mẫu thiết kế sẵn — thi công nhanh, giá tốt | 10+ mẫu thiết kế · Lắp đặt 3–5 ngày · Đào tạo · Bảo trì 1 năm · BH 24 tháng |
| 03 | **Thiết Kế Trọn Gói A-Z** *(Theo yêu cầu)* | 30.000.000đ | Thiết kế riêng theo không gian từ bản vẽ đến nghiệm thu | Khảo sát miễn phí · 3D trước thi công · Thi công A-Z · Lập trình kịch bản · BH 36 tháng |

---

## 4. Trang Dự Án (`/du-an`)

**Mục đích:** Thư viện toàn bộ công trình đã thực hiện
**Dữ liệu:** Tải từ API `/api/projects` (realtime từ database)

### Bộ lọc danh mục
5 nút filter: `Tất Cả` · `Nhà Ở` · `Resort` · `Công Viên` · `Thương Mại`

### Masonry Grid
- Bố cục kiểu masonry (cột tự động)
- Mỗi thẻ: ảnh, hover → hiển thị tên dự án + địa điểm + danh mục + năm

### Lightbox (khi click vào ảnh)
- Xem ảnh fullsize
- Điều hướng qua lại nếu dự án có nhiều ảnh
- Hiển thị: tên dự án, địa điểm, năm, danh mục, mô tả, thông số kỹ thuật

---

## 5. Trang Sản Phẩm (`/san-pham`)

**Mục đích:** Catalogue các mẫu thiết kế nhạc nước sẵn có
**Dữ liệu:** Tải từ API `/api/templates`

### Danh sách mẫu (grid 3 cột)
Mỗi thẻ sản phẩm gồm:
- Ảnh mẫu
- Tên mẫu
- Mô tả ngắn
- Giá khởi điểm (`Từ X.XXXđ`)
- Nút `[Báo Giá]` → `/bao-gia?template={id}`

> Khi chưa có dữ liệu: hiển thị trang trống với nút *"Nhận tư vấn riêng"* → `/bao-gia`

---

## 6. Trang Blog (`/blog`)

**Mục đích:** Nội dung kiến thức, xu hướng ngành nhạc nước
**Dữ liệu:** Tải từ API `/api/posts?published=true`

### Danh sách bài viết (grid 3 cột)
Mỗi thẻ bài viết gồm:
- Ảnh bìa (nếu có)
- Tags (dạng badge)
- Tiêu đề bài viết
- Tóm tắt (2 dòng)
- Ngày đăng + thời gian đọc (tính tự động ÷ 200 từ/phút)

> Khi chưa có bài viết: hiển thị thông báo trống

---

## 7. Chi Tiết Bài Viết (`/blog/[slug]`)

Gồm các thành phần:
- Breadcrumb `← Blog`
- Ảnh bìa fullwidth (nếu có)
- Tags
- Tiêu đề bài viết
- Meta: ngày đăng · thời gian đọc · tác giả
- Nội dung bài viết (HTML được render với class `.prose-clean`)

**SEO:** Tự động generate `<title>`, `<description>`, OpenGraph từ dữ liệu bài viết.

---

## 8. Trang Báo Giá (`/bao-gia`)

**Mục đích:** Thu thập thông tin khách hàng tiềm năng (Lead generation)
**Form:** 3 bước với progress bar

### Bước 1 — Hình thức
Chọn 1 trong 3 lựa chọn:
- **Lắp Mẫu Sẵn Có** — Chọn từ bộ sưu tập mẫu thiết kế đẹp, thi công nhanh.
- **Thiết Kế Riêng** — Thiết kế độc quyền theo ý tưởng và không gian của bạn.
- **Mua Thiết Bị** — Chỉ cần thiết bị — bạn tự lắp hoặc có thợ riêng.

### Bước 2 — Kích thước
Chọn 1 trong 3 diện tích:
- **Dưới 5m²** — Tiểu cảnh nhỏ, ban công, hành lang.
- **5 – 20m²** — Sân vườn, sân thượng, khoảng sân nhỏ.
- **Trên 20m²** — Công viên, resort, sân lớn, công trình thương mại.

### Bước 3 — Thông tin liên hệ
| Trường | Bắt buộc | Validation |
|---|---|---|
| Họ và tên | Có | Tối thiểu 2 ký tự |
| Số điện thoại / Zalo | Có | Regex số VN: `(0|+84)[0-9]{8,10}` |
| Địa chỉ / Khu vực | Không | — |
| Ghi chú thêm | Không | — |

**Sau khi gửi:** Gọi API `POST /api/leads` → redirect → `/cam-on`

---

## 9. Trang Cảm Ơn (`/cam-on`)

Hiển thị sau khi khách hàng gửi form báo giá thành công.

**Nội dung:**
- Icon checkmark tròn xanh
- Tiêu đề: *"Cảm ơn bạn!"*
- Thông điệp: *"Yêu cầu báo giá đã được ghi nhận. Chúng tôi sẽ liên hệ qua số điện thoại / Zalo trong vòng **2 giờ làm việc**."*
- Nút `[Về trang chủ]` + Link `[Xem dự án thực tế]`

---

## 10. Khu Vực Admin (`/admin`)

Yêu cầu đăng nhập. Xác thực qua `next-auth` Credentials với `ADMIN_PASSWORD`.

### 10.1 Trang Đăng Nhập (`/admin/login`)
Form đơn giản: ô nhập mật khẩu → nếu đúng → redirect `/admin`

### 10.2 Dashboard (`/admin`)
Tổng quan nhanh: số lượng leads mới, dự án, bài viết.

### 10.3 Quản Lý Leads (`/admin/leads`)
Bảng danh sách yêu cầu báo giá với các cột:
- Họ tên · Số điện thoại · Hình thức · Kích thước · Địa điểm · Ghi chú · Thời gian gửi · Trạng thái

**Hành động:** Đánh dấu đã xử lý / Xóa lead

### 10.4 Quản Lý Dự Án (`/admin/projects`)
CRUD dự án với các trường:
- Tên dự án · Địa điểm · Danh mục (HOME/RESORT/PARK/COMMERCIAL) · Năm · Ảnh đại diện · Ảnh thư viện · Mô tả · Thông số kỹ thuật · Nổi bật (isFeatured)

### 10.5 Quản Lý Mẫu Sản Phẩm (`/admin/templates`)
CRUD mẫu thiết kế với các trường:
- Tên mẫu · Ảnh · Mô tả · Giá khởi điểm · Kích thước phù hợp · Danh mục · Active/Inactive

### 10.6 Quản Lý Blog (`/admin/blog`)
CRUD bài viết với các trường:
- Tiêu đề · Slug (tự động từ tiêu đề) · Tóm tắt · Ảnh bìa · Nội dung (HTML editor) · Tags · Tác giả · Trạng thái (Draft/Published) · Ngày đăng

---

## 11. Layout Chung

### Navbar (thanh điều hướng)
- **Vị trí:** Fixed top, z-50
- **Trạng thái trong suốt:** Text đen trên nền trắng hero
- **Khi scroll:** Glass effect (`bg-white/95 backdrop-blur-md`) + border + shadow nhẹ
- **Logo:** "Smart Fountain" — link về `/`
- **Liên kết:** Dự Án · Sản Phẩm · Blog · Báo Giá
- **CTA button:** `[Nhận Báo Giá]` (nền blue-600) → `/bao-gia`
- **Mobile:** Hamburger menu, full-width dropdown

### Footer
- **Nền:** `bg-gray-50` (xám rất nhạt)
- **Cột 1–2:** Brand name + mô tả + social links (Facebook, Zalo)
- **Cột 3:** Quick links (Dự Án · Sản Phẩm · Blog · Báo Giá)
- **Cột 4:** Liên hệ (Số điện thoại · Địa chỉ TP.HCM)
- **Bottom bar:** Copyright + "Built with Next.js · Supabase · Vercel"

### Contact Bubbles (nút nổi liên hệ nhanh)
- **Vị trí:** Fixed bottom-right góc màn hình
- **Toggle:** Nhấn nút mở/đóng 3 kênh liên hệ
- **3 kênh:**
  - Phone — Gọi trực tiếp
  - Zalo — Chat Zalo
  - Messenger — Chat Facebook Messenger

> ⚠️ Các đường dẫn (href) hiện là placeholder — cần cập nhật số điện thoại và link thực tế.

---

## 12. Database Schema

### Bảng `Lead` — Yêu cầu báo giá
| Trường | Kiểu | Ghi chú |
|---|---|---|
| id | String | UUID |
| fullName | String | Họ tên khách hàng |
| phone | String | Số điện thoại / Zalo |
| location | String? | Địa chỉ / khu vực |
| serviceType | String | READY_MADE / CUSTOM_AZ / DEVICE_ONLY |
| areaSize | String | SMALL / MEDIUM / LARGE |
| note | String? | Ghi chú thêm |
| status | String | NEW / CONTACTED / CLOSED |
| createdAt | DateTime | Thời gian gửi |

### Bảng `Project` — Dự án thực tế
| Trường | Kiểu | Ghi chú |
|---|---|---|
| id | String | UUID |
| title | String | Tên dự án |
| location | String | Địa điểm |
| category | String | HOME / RESORT / PARK / COMMERCIAL |
| year | Int | Năm hoàn thành |
| thumbnailUrl | String | Ảnh đại diện |
| mediaUrls | String[] | Thư viện ảnh/video |
| description | String? | Mô tả |
| specs | Json? | Thông số kỹ thuật |
| isFeatured | Boolean | Hiển thị trên trang chủ |

### Bảng `DesignTemplate` — Mẫu sản phẩm
| Trường | Kiểu | Ghi chú |
|---|---|---|
| id | String | UUID |
| title | String | Tên mẫu |
| imageUrl | String | Ảnh mẫu |
| description | String | Mô tả |
| basePrice | Float | Giá khởi điểm |
| suitableSize | String | Kích thước phù hợp |
| category | String | Danh mục |
| isActive | Boolean | Hiển thị/ẩn |

### Bảng `Post` — Bài viết blog
| Trường | Kiểu | Ghi chú |
|---|---|---|
| id | String | UUID |
| title | String | Tiêu đề |
| slug | String | URL slug (unique) |
| summary | String | Tóm tắt |
| content | String | Nội dung HTML |
| coverImageUrl | String? | Ảnh bìa |
| tags | String[] | Danh sách tags |
| authorName | String | Tên tác giả |
| isPublished | Boolean | Đã xuất bản |
| publishedAt | DateTime? | Thời gian xuất bản |

---

## 13. API Endpoints

| Method | Endpoint | Mô tả | Auth |
|---|---|---|---|
| GET | `/api/projects` | Lấy danh sách dự án | Public |
| POST | `/api/projects` | Tạo dự án mới | Admin |
| GET | `/api/projects/[id]` | Chi tiết dự án | Public |
| PUT | `/api/projects/[id]` | Cập nhật dự án | Admin |
| DELETE | `/api/projects/[id]` | Xóa dự án | Admin |
| GET | `/api/templates` | Lấy danh sách mẫu | Public |
| POST | `/api/templates` | Tạo mẫu mới | Admin |
| GET | `/api/templates/[id]` | Chi tiết mẫu | Public |
| PUT | `/api/templates/[id]` | Cập nhật mẫu | Admin |
| DELETE | `/api/templates/[id]` | Xóa mẫu | Admin |
| GET | `/api/posts` | Lấy danh sách bài viết | Public |
| POST | `/api/posts` | Tạo bài viết mới | Admin |
| GET | `/api/posts/[slug]` | Chi tiết bài viết | Public |
| PUT | `/api/posts/[slug]` | Cập nhật bài viết | Admin |
| DELETE | `/api/posts/[slug]` | Xóa bài viết | Admin |
| POST | `/api/leads` | Gửi yêu cầu báo giá | Public |
| GET | `/api/leads` | Lấy danh sách leads | Admin |
| PUT | `/api/leads/[id]` | Cập nhật trạng thái lead | Admin |
| DELETE | `/api/leads/[id]` | Xóa lead | Admin |
| POST | `/api/upload` | Upload ảnh lên Cloudinary | Admin |
| GET/POST | `/api/auth/[...nextauth]` | NextAuth xác thực | — |

---

## 14. Thông Tin Cần Cập Nhật (Placeholder)

Các thông tin sau hiện là **placeholder** — cần thay bằng dữ liệu thật trước khi go-live:

| Vị trí | Nội dung placeholder | Thay bằng |
|---|---|---|
| Footer · ContactBubbles | `0901 234 567` | Số điện thoại thật |
| Footer · ContactBubbles | `https://facebook.com` | Link fanpage Facebook thật |
| Footer · ContactBubbles | `https://zalo.me` | Link Zalo OA thật |
| Footer | `TP. Hồ Chí Minh, Việt Nam` | Địa chỉ văn phòng / xưởng thật |
| HeroSection stats | `50+` · `8+` · `100%` | Số liệu thật của công ty |
| Trang chủ · Dự án | Ảnh từ Unsplash | Ảnh dự án thật của công ty |
| Admin | `ADMIN_PASSWORD=Nhacnuoc123` | Mật khẩu admin thật (trong `.env.local`) |

---

## 15. Backlog (Chưa Triển Khai)

| ID | Tính năng | Mô tả |
|---|---|---|
| NOTIFY-1 | Gmail SMTP | Gửi email thông báo khi có lead mới |
| NOTIFY-2 | Telegram Bot | Push notification qua Telegram khi có lead |
| NOTIFY-3 | Kết hợp notify | Gmail + Telegram đồng thời |
| SEO-1 | Google Analytics | Tích hợp GA4 tracking |
| SEO-2 | Schema Markup | Structured data cho LocalBusiness |
| UX-1 | Video background | Hero section có video nhạc nước nền |
| UX-2 | Live chat | Tích hợp chat widget (Tawk.to hoặc Crisp) |

---

*Cập nhật lần cuối: 16/06/2026*

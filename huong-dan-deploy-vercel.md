# Hướng Dẫn Deploy lên Vercel — Smart Fountain

> Miễn phí hoàn toàn với Vercel Hobby Plan + Supabase Free Tier + Cloudinary Free Tier.
> Thời gian thực hiện: khoảng **20–30 phút**.

---

## Tổng Quan Luồng Deploy

```
Code (local) → GitHub (repo) → Vercel (auto-deploy)
                                      ↓
                               Supabase (database)
                               Cloudinary (ảnh)
```

Mỗi lần bạn `git push` → Vercel tự động build và deploy lại. Không cần làm thủ công.

---

## BƯỚC 1 — Đẩy Code lên GitHub

### 1.1 Tạo tài khoản GitHub (nếu chưa có)
→ https://github.com/signup

### 1.2 Tạo repository mới
1. Truy cập https://github.com/new
2. Điền thông tin:
   - **Repository name:** `smart-fountain-website` (hoặc tên tùy ý)
   - **Visibility:** `Private` ← chọn Private để bảo vệ code
   - **KHÔNG** tick "Add a README file"
3. Nhấn **Create repository**
4. GitHub sẽ hiện trang với URL dạng: `https://github.com/username/smart-fountain-website`

### 1.3 Push code từ máy lên GitHub

Mở terminal tại thư mục dự án và chạy lần lượt:

```powershell
cd D:\Projects\WebsiteNhacNuoc

# Khởi tạo git (nếu chưa có)
git init

# Tạo file .gitignore ở thư mục gốc
# (đã có sẵn trong frontend-nextjs, cần thêm ở root)

# Add toàn bộ file
git add .

# Commit đầu tiên
git commit -m "feat: initial commit — Smart Fountain website"

# Kết nối với GitHub repo vừa tạo (thay YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/smart-fountain-website.git

# Push lên GitHub
git branch -M main
git push -u origin main
```

> ⚠️ **Quan trọng:** File `.env.local` đã được `.gitignore` bỏ qua — **không bao giờ** bị đẩy lên GitHub. Bạn sẽ nhập các biến môi trường trực tiếp trên Vercel ở bước sau.

---

## BƯỚC 2 — Tạo Tài Khoản Vercel

1. Truy cập https://vercel.com/signup
2. Chọn **Continue with GitHub** ← đăng nhập bằng tài khoản GitHub vừa tạo
3. Vercel sẽ yêu cầu authorize — nhấn **Authorize Vercel**
4. Chọn plan **Hobby (Free)** → nhấn Continue

---

## BƯỚC 3 — Import Project từ GitHub vào Vercel

1. Từ Vercel Dashboard → nhấn **Add New → Project**
2. Tìm repo `smart-fountain-website` → nhấn **Import**
3. Vercel tự detect là Next.js project

### Cấu hình Build Settings

| Setting | Giá trị |
|---|---|
| **Framework Preset** | Next.js (tự detect) |
| **Root Directory** | `frontend-nextjs` ← **QUAN TRỌNG** |
| **Build Command** | `next build` (mặc định) |
| **Output Directory** | `.next` (mặc định) |
| **Install Command** | `npm install` (mặc định) |

> ⚠️ **Root Directory** phải là `frontend-nextjs` vì code Next.js nằm trong subfolder, không phải thư mục gốc của repo.

### Nhập Environment Variables

Nhấn **Environment Variables** → thêm từng biến sau:

| Name | Value | Ghi chú |
|---|---|---|
| `DATABASE_URL` | `postgresql://postgres.skkzztetquznqjyxztsp:KFk8q49TmisKjm4B@aws-1-ap-southeast-1.pooler.supabase.com:5432/postgres` | Copy từ `.env.local` |
| `ADMIN_PASSWORD` | `Nhacnuoc123` | Đổi mật khẩu mạnh hơn trước go-live |
| `NEXTAUTH_SECRET` | *(copy từ `.env.local`)* | Chuỗi bí mật ngẫu nhiên |
| `NEXTAUTH_URL` | `https://YOUR-PROJECT.vercel.app` | Điền sau khi biết URL (xem bên dưới) |
| `CLOUDINARY_CLOUD_NAME` | *(copy từ `.env.local`)* | Tên cloud Cloudinary |
| `CLOUDINARY_API_KEY` | *(copy từ `.env.local`)* | API key Cloudinary |
| `CLOUDINARY_API_SECRET` | *(copy từ `.env.local`)* | API secret Cloudinary |

> 💡 **Cách lấy NEXTAUTH_URL:** Lần deploy đầu bạn chưa biết URL → tạm thời để `https://localhost:3000`. Sau khi deploy xong, Vercel sẽ cấp URL thật → quay lại cập nhật.

4. Sau khi điền xong → nhấn **Deploy**

---

## BƯỚC 4 — Chờ Build và Deploy

Vercel sẽ:
1. Clone repo từ GitHub
2. Chạy `npm install`
3. Chạy `next build`
4. Deploy lên edge network toàn cầu

Thường mất **2–4 phút** cho lần đầu.

Nếu build thành công → bạn thấy màn hình **Congratulations!** với URL dạng:
```
https://smart-fountain-website-abc123.vercel.app
```

---

## BƯỚC 5 — Cập Nhật NEXTAUTH_URL

Sau khi deploy xong, bạn biết URL thật → cập nhật lại:

1. Vercel Dashboard → chọn project → **Settings** → **Environment Variables**
2. Tìm `NEXTAUTH_URL` → nhấn Edit
3. Thay giá trị thành URL thật, ví dụ: `https://smart-fountain-website.vercel.app`
4. Nhấn **Save**
5. Vercel sẽ hỏi redeploy → chọn **Redeploy**

---

## BƯỚC 6 — Kiểm Tra Sau Deploy

Truy cập URL Vercel của bạn và kiểm tra từng trang:

| Trang | URL | Kiểm tra |
|---|---|---|
| Trang chủ | `/` | Hero, sections hiển thị đúng |
| Dự án | `/du-an` | Tải từ Supabase, filter hoạt động |
| Sản phẩm | `/san-pham` | Tải từ Supabase |
| Blog | `/blog` | Tải từ Supabase |
| Báo giá | `/bao-gia` | Form 3 bước hoạt động |
| Gửi form | Điền form → submit | Redirect đến `/cam-on` + kiểm tra Supabase có lead mới |
| Admin | `/admin/login` | Đăng nhập bằng ADMIN_PASSWORD |
| Admin leads | `/admin/leads` | Thấy lead vừa gửi |

---

## BƯỚC 7 (Tùy Chọn) — Custom Domain

Nếu bạn có tên miền riêng (VD: `smartfountain.vn`):

1. Vercel Dashboard → project → **Settings** → **Domains**
2. Nhập tên miền → nhấn **Add**
3. Vercel sẽ hiện DNS records cần thêm:
   - Nếu dùng **subdomain** (vd: `www.smartfountain.vn`): thêm **CNAME** record → `cname.vercel-dns.com`
   - Nếu dùng **root domain** (vd: `smartfountain.vn`): thêm **A record** → IP của Vercel
4. Vào nhà cung cấp domain (Mắt Bão, Tên Miền Việt...) → DNS Settings → thêm record
5. Chờ 5–30 phút để DNS propagate
6. Vercel tự cấp SSL certificate (HTTPS) miễn phí

> ⚠️ Sau khi có custom domain, cập nhật lại `NEXTAUTH_URL` thành domain thật: `https://smartfountain.vn`

---

## BƯỚC 8 — Thiết Lập Auto-Deploy

Vercel đã tự động cài **GitHub integration** — mỗi khi bạn push code:

```powershell
git add .
git commit -m "update: thay đổi nội dung"
git push
```

→ Vercel **tự động deploy** trong ~2 phút. Không cần làm gì thêm.

---

## Xử Lý Lỗi Thường Gặp

### Lỗi: Build failed — "Module not found"
**Nguyên nhân:** Root Directory chưa đúng  
**Giải pháp:** Vào Settings → General → Root Directory → đổi thành `frontend-nextjs`

---

### Lỗi: "Environment variable not found"
**Nguyên nhân:** Thiếu biến môi trường  
**Giải pháp:** Settings → Environment Variables → kiểm tra đủ 7 biến

---

### Lỗi: Admin login không hoạt động
**Nguyên nhân:** `NEXTAUTH_URL` sai  
**Giải pháp:** Cập nhật `NEXTAUTH_URL` đúng với URL Vercel hiện tại → Redeploy

---

### Lỗi: Database connection failed
**Nguyên nhân:** `DATABASE_URL` sai hoặc Supabase IP blocked  
**Giải pháp:**
1. Kiểm tra lại chuỗi kết nối trong `.env.local`
2. Vào Supabase Dashboard → Settings → Database → Connection Pooling → copy URL lại

---

### Lỗi: Ảnh không hiển thị (Cloudinary)
**Nguyên nhân:** Thiếu biến Cloudinary  
**Giải pháp:** Kiểm tra 3 biến `CLOUDINARY_*` trong Environment Variables

---

## Giới Hạn Free Tier

| Service | Giới hạn Free |
|---|---|
| **Vercel Hobby** | 100GB bandwidth/tháng · 100 deployments/ngày · Không custom domain giới hạn |
| **Supabase Free** | 500MB database · 1GB file storage · 2 dự án |
| **Cloudinary Free** | 25GB storage · 25GB bandwidth/tháng |

> Đủ dùng cho giai đoạn thử nghiệm và vận hành nhỏ (vài trăm khách/tháng).

---

## Checklist Trước Khi Go-Live

- [ ] Đổi `ADMIN_PASSWORD` thành mật khẩu mạnh (8+ ký tự, có số và ký tự đặc biệt)
- [ ] Cập nhật số điện thoại thật trong `Footer.tsx` và `ContactBubbles.tsx`
- [ ] Cập nhật link Facebook/Zalo thật
- [ ] Thay ảnh Unsplash bằng ảnh dự án thật
- [ ] Cập nhật số liệu thống kê trong `HeroSection.tsx` (50+ công trình...)
- [ ] Thêm ít nhất 1 bài blog để trang `/blog` không trống
- [ ] Test form báo giá end-to-end (submit → kiểm tra admin)
- [ ] Test trên mobile (responsive)
- [ ] Cập nhật `NEXTAUTH_URL` đúng với URL/domain thật

---

*Tài liệu này được tạo ngày 16/06/2026*


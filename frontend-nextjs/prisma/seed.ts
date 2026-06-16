/**
 * Prisma Seed Script — Smart Fountain
 * Chạy: npx prisma db seed
 *
 * Dữ liệu test đầy đủ cho tất cả category:
 *  - Projects: HOME (2), RESORT (2), PARK (2), COMMERCIAL (2)
 *  - DesignTemplates: 6 mẫu thiết kế
 *  - Posts (Blog): 6 bài viết published
 *  - Leads: 5 yêu cầu báo giá mẫu
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ─── Ảnh đã upload lên Cloudinary ───────────────────────────────────────────
const IMG = {
  // Projects
  proj_biethu_thaodien:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603733/smartfountain/projects/proj_biethu_thaodien.jpg",
  proj_vinhomes_hanoi:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603735/smartfountain/projects/proj_vinhomes_hanoi.jpg",
  proj_resort_phuquoc:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603737/smartfountain/projects/proj_resort_phuquoc.jpg",
  proj_hotel_danang:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603739/smartfountain/projects/proj_hotel_danang.jpg",
  proj_park_phutho:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603742/smartfountain/projects/proj_park_phutho.jpg",
  proj_quangtruong_thanhhoa:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603744/smartfountain/projects/proj_quangtruong_thanhhoa.jpg",
  proj_shophouse_binhduong:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603746/smartfountain/projects/proj_shophouse_binhduong.jpg",
  proj_vincom_hcm:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603749/smartfountain/projects/proj_vincom_hcm.jpg",
  // Templates
  tmpl_compact_circle:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603751/smartfountain/templates/tmpl_compact_circle.jpg",
  tmpl_garden_elegance:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603753/smartfountain/templates/tmpl_garden_elegance.jpg",
  tmpl_rainbow_arch:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603756/smartfountain/templates/tmpl_rainbow_arch.jpg",
  tmpl_lotus_float:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603758/smartfountain/templates/tmpl_lotus_float.jpg",
  tmpl_waterfall_wall:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603761/smartfountain/templates/tmpl_waterfall_wall.jpg",
  tmpl_grand_plaza:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603763/smartfountain/templates/tmpl_grand_plaza.jpg",
  // Blog
  blog_led_sync:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603766/smartfountain/blog/blog_led_sync.jpg",
  blog_maintenance:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603768/smartfountain/blog/blog_maintenance.jpg",
  blog_design_trend:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603770/smartfountain/blog/blog_design_trend.jpg",
  blog_home_guide:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603773/smartfountain/blog/blog_home_guide.jpg",
  blog_ip68_tech:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603776/smartfountain/blog/blog_ip68_tech.jpg",
  blog_resort_case:
    "https://res.cloudinary.com/dfeeeoor1/image/upload/v1781603778/smartfountain/blog/blog_resort_case.jpg",
};

// ─── PROJECTS ───────────────────────────────────────────────────────────────
const projects = [
  // HOME
  {
    title: "Đài Phun Nước Biệt Thự Thảo Điền",
    location: "Quận 2, TP. Hồ Chí Minh",
    category: "HOME",
    year: 2024,
    thumbnailUrl: IMG.proj_biethu_thaodien,
    mediaUrls: [IMG.proj_biethu_thaodien, IMG.proj_vinhomes_hanoi],
    description:
      "Hệ thống nhạc nước cao cấp được thiết kế riêng cho biệt thự tại khu Thảo Điền, Quận 2. Diện tích 8m² với 24 vòi phun LED RGB 16 triệu màu đồng bộ âm nhạc hoàn toàn tự động. Toàn bộ thiết bị đạt chuẩn chống nước IP68, điều khiển tiện lợi qua ứng dụng smartphone.",
    specs: {
      "Diện tích": "8 m²",
      "Số vòi phun": "24 vòi",
      "Đèn LED": "RGB 16M màu IP68",
      "Điều khiển": "App iOS/Android + Remote",
      "Công suất": "2.5 kW",
      "Bảo hành": "36 tháng",
    },
    isFeatured: true,
  },
  {
    title: "Nhạc Nước Sân Vườn Biệt Thự Vinhomes",
    location: "Gia Lâm, Hà Nội",
    category: "HOME",
    year: 2025,
    thumbnailUrl: IMG.proj_vinhomes_hanoi,
    mediaUrls: [IMG.proj_vinhomes_hanoi, IMG.proj_biethu_thaodien],
    description:
      "Tiểu cảnh nhạc nước lãng mạn cho biệt thự trong khu đô thị Vinhomes Ocean Park, Gia Lâm. Thiết kế tối giản, sang trọng với hồ nước hình tròn đường kính 3m. Vòi phun hình hoa sen đặc biệt, đèn LED ấm tạo không gian thư giãn lý tưởng sau giờ làm việc.",
    specs: {
      "Diện tích": "7 m²",
      "Số vòi phun": "12 vòi",
      "Kiểu vòi": "Hoa sen 5 cánh",
      "Đèn LED": "Warm White IP68",
      "Điều khiển": "Tự động theo lịch",
      "Bảo hành": "24 tháng",
    },
    isFeatured: false,
  },
  // RESORT
  {
    title: "Nhạc Nước Resort Phú Quốc",
    location: "Phú Quốc, Kiên Giang",
    category: "RESORT",
    year: 2024,
    thumbnailUrl: IMG.proj_resort_phuquoc,
    mediaUrls: [IMG.proj_resort_phuquoc, IMG.proj_hotel_danang],
    description:
      "Hệ thống đài phun nước nhạc nước ngoài trời cho resort 5 sao tại Phú Quốc. Diện tích 120m² với 80 vòi phun tạo hình nghệ thuật, 15 kịch bản âm nhạc thay đổi hàng đêm. Biểu diễn mỗi tối từ 20:00–22:00, điểm nhấn thu hút du khách và tăng doanh thu khu nghỉ dưỡng.",
    specs: {
      "Diện tích": "120 m²",
      "Số vòi phun": "80 vòi",
      "Đèn LED": "RGB Full color IP68",
      "Kịch bản": "15 chương trình",
      "Công suất": "12 kW",
      "Hệ thống âm thanh": "Surround 5.1 – 10kW",
      "Bảo hành": "36 tháng",
    },
    isFeatured: true,
  },
  {
    title: "Đài Phun Nước Khách Sạn The Cliff",
    location: "Sơn Trà, Đà Nẵng",
    category: "RESORT",
    year: 2023,
    thumbnailUrl: IMG.proj_hotel_danang,
    mediaUrls: [IMG.proj_hotel_danang, IMG.proj_resort_phuquoc],
    description:
      "Hệ thống nhạc nước sang trọng tại sảnh ngoài trời khách sạn The Cliff Đà Nẵng. Kết hợp với tầm nhìn ra biển tuyệt đẹp, tạo nên không gian nghỉ dưỡng đẳng cấp. Biểu diễn 3 lần/ngày với nền nhạc thư giãn, trở thành điểm check-in yêu thích của khách lưu trú.",
    specs: {
      "Diện tích": "45 m²",
      "Số vòi phun": "36 vòi",
      "Đèn LED": "RGB IP68",
      "Âm thanh": "Line Array Surround 5.1",
      "Kịch bản": "8 chương trình",
      "Bảo hành": "36 tháng",
    },
    isFeatured: false,
  },
  // PARK
  {
    title: "Nhạc Nước Công Viên Văn Lang",
    location: "Việt Trì, Phú Thọ",
    category: "PARK",
    year: 2024,
    thumbnailUrl: IMG.proj_park_phutho,
    mediaUrls: [IMG.proj_park_phutho, IMG.proj_quangtruong_thanhhoa],
    description:
      "Đài phun nước nhạc nước lớn nhất tỉnh Phú Thọ tại Công Viên Văn Lang lịch sử. Diện tích 300m² với 150 vòi phun đa tầng và hệ thống laser màu. Mỗi cuối tuần thu hút hàng nghìn người dân đến thưởng thức. Biểu diễn tối thứ 6, 7 và Chủ nhật từ 20:00–21:30.",
    specs: {
      "Diện tích": "300 m²",
      "Số vòi phun": "150 vòi",
      "Đèn LED": "RGB Full color IP68",
      "Laser": "20W Green/Red",
      "Kịch bản": "25 chương trình",
      "Công suất": "35 kW",
      "Bảo hành": "36 tháng",
    },
    isFeatured: false,
  },
  {
    title: "Đài Phun Nước Quảng Trường Lam Sơn",
    location: "TP. Thanh Hóa, Thanh Hóa",
    category: "PARK",
    year: 2023,
    thumbnailUrl: IMG.proj_quangtruong_thanhhoa,
    mediaUrls: [IMG.proj_quangtruong_thanhhoa, IMG.proj_park_phutho],
    description:
      "Công trình nhạc nước biểu tượng của tỉnh Thanh Hóa tại Quảng Trường Lam Sơn lịch sử. Thiết kế lấy cảm hứng từ trống đồng Đông Sơn, kết hợp hài hòa giữa âm nhạc truyền thống và hiện đại. Đã trở thành điểm check-in nổi tiếng và niềm tự hào của người dân Xứ Thanh.",
    specs: {
      "Diện tích": "500 m²",
      "Số vòi phun": "200 vòi",
      "Đèn LED": "RGB + Laser IP68",
      "Âm thanh": "Line Array 20kW",
      "Kịch bản": "30 chương trình",
      "Công suất": "55 kW",
      "Bảo hành": "48 tháng",
    },
    isFeatured: false,
  },
  // COMMERCIAL
  {
    title: "Tiểu Cảnh Nhạc Nước Shophouse Aeon Mall",
    location: "Bình Dương",
    category: "COMMERCIAL",
    year: 2025,
    thumbnailUrl: IMG.proj_shophouse_binhduong,
    mediaUrls: [IMG.proj_shophouse_binhduong, IMG.proj_vincom_hcm],
    description:
      "Hệ thống tiểu cảnh nhạc nước trong nhà cho khu shophouse thương mại tại Aeon Mall Bình Dương. Thiết kế hiện đại, tối giản với đèn LED trắng ấm, tạo điểm nhấn sang trọng thu hút khách mua sắm. Vận hành tự động 24/7, tiết kiệm điện với bộ điều tốc thông minh.",
    specs: {
      "Diện tích": "15 m²",
      "Số vòi phun": "18 vòi",
      "Đèn LED": "Warm White IP68",
      "Điều khiển": "Tự động 24/7",
      "Tiết kiệm điện": "VFD Inverter",
      "Bảo hành": "24 tháng",
    },
    isFeatured: true,
  },
  {
    title: "Nhạc Nước Trung Tâm Thương Mại Vincom",
    location: "Quận 9, TP. Hồ Chí Minh",
    category: "COMMERCIAL",
    year: 2024,
    thumbnailUrl: IMG.proj_vincom_hcm,
    mediaUrls: [IMG.proj_vincom_hcm, IMG.proj_shophouse_binhduong],
    description:
      "Đài phun nước nhạc nước ngoài trời tại khu plaza trung tâm thương mại Vincom Mega Mall. Hoạt động từ 9:00–22:00 với 8 kịch bản âm nhạc xen kẽ. Điểm tổ chức sự kiện thường xuyên, tăng thời gian lưu trú của khách hàng và doanh thu cho các gian hàng.",
    specs: {
      "Diện tích": "60 m²",
      "Số vòi phun": "48 vòi",
      "Đèn LED": "RGB Full color IP68",
      "Kịch bản": "8 chương trình",
      "Công suất": "8 kW",
      "Bảo hành": "36 tháng",
    },
    isFeatured: false,
  },
];

// ─── DESIGN TEMPLATES ───────────────────────────────────────────────────────
const templates = [
  {
    title: "Compact Circle — Tiểu Cảnh Tròn Mini",
    description:
      "Mẫu nhạc nước hình tròn nhỏ gọn, phù hợp cho ban công, hành lang và không gian nội thất. 8 vòi phun tạo vòng tròn bọt nước nhẹ nhàng, đèn LED 7 màu đổi theo nhịp nhạc. Lắp đặt trong 1 ngày, không cần đục đẽo kết cấu.",
    imageUrl: IMG.tmpl_compact_circle,
    basePrice: 12000000,
    isActive: true,
  },
  {
    title: "Garden Elegance — Sân Vườn Tinh Tế",
    description:
      "Thiết kế sang trọng cho sân vườn biệt thự và townhouse. Hồ nước hình chữ nhật 3×2m với 16 vòi phun đối xứng, đèn LED RGB đa màu. Kịch bản nhạc nước lập trình sẵn 5 chế độ: Thư giãn, Vui tươi, Lãng mạn, Tiệc, Bình minh.",
    imageUrl: IMG.tmpl_garden_elegance,
    basePrice: 22000000,
    isActive: true,
  },
  {
    title: "Rainbow Arch — Vòm Cầu Vồng",
    description:
      "Hiệu ứng cầu vồng nước ấn tượng với 2 vòi phun chéo nhau tạo thành cung tròn cao 1.5m. Đèn LED RGB chiếu xuyên qua nước tạo cầu vồng thật sự. Mẫu được ưa thích nhất cho lối vào biệt thự và sân vườn phong thủy.",
    imageUrl: IMG.tmpl_rainbow_arch,
    basePrice: 18000000,
    isActive: true,
  },
  {
    title: "Lotus Float — Đài Hoa Sen Nổi",
    description:
      "Mẫu thiết kế lấy cảm hứng từ hoa sen Việt Nam. Bệ hoa sen nổi trên mặt nước, trung tâm là vòi phun chính cao 2m, xung quanh là 12 vòi phun nhỏ tạo hình cánh hoa. Đặc biệt phù hợp cho sân vườn phong cách Á Đông, resort và spa.",
    imageUrl: IMG.tmpl_lotus_float,
    basePrice: 28000000,
    isActive: true,
  },
  {
    title: "Waterfall Wall — Tường Nước Thác",
    description:
      "Bức tường nước từ kính cường lực cao 2m, nước chảy tầng tầng lớp lớp tạo âm thanh thác nước êm dịu. Tích hợp đèn LED nền sau kính. Phù hợp cho sảnh khách sạn, văn phòng cao cấp, showroom và khu vực lễ tân.",
    imageUrl: IMG.tmpl_waterfall_wall,
    basePrice: 35000000,
    isActive: true,
  },
  {
    title: "Grand Plaza — Đài Phun Quảng Trường",
    description:
      "Mẫu đài phun nước quy mô lớn cho quảng trường, công viên và khu thương mại. Diện tích từ 50–200m², 40–120 vòi phun lập trình theo nhạc, hệ thống laser và đèn LED đồng bộ. Giải pháp tổng thể từ thiết kế 3D đến lập trình 20+ kịch bản biểu diễn.",
    imageUrl: IMG.tmpl_grand_plaza,
    basePrice: 85000000,
    isActive: true,
  },
];

// ─── BLOG POSTS ─────────────────────────────────────────────────────────────
const posts = [
  {
    title: "Đèn LED RGB Đồng Bộ Âm Nhạc: Công Nghệ Đứng Sau Nhạc Nước Thông Minh",
    slug: "den-led-rgb-dong-bo-am-nhac",
    summary:
      "Khám phá cách hệ thống LED RGB 16 triệu màu phân tích nhịp điệu thời gian thực và tạo ra màn trình diễn ánh sáng-nước đồng bộ hoàn hảo trong từng millisecond.",
    content: `<h2>Công nghệ LED RGB trong nhạc nước là gì?</h2>
<p>Hệ thống nhạc nước thông minh hiện đại không chỉ là những vòi phun nước đẹp mắt — đó là sự kết hợp tinh tế giữa kỹ thuật điện tử, xử lý tín hiệu âm thanh và điều khiển cơ học chính xác. Trái tim của hệ thống chính là bộ điều khiển LED RGB đồng bộ âm nhạc.</p>

<h2>Cách LED phân tích nhịp nhạc</h2>
<p>Bộ xử lý trung tâm liên tục phân tích tín hiệu âm thanh đầu vào, tách thành 3 dải tần:</p>
<ul>
  <li><strong>Bass (20–250 Hz):</strong> Điều khiển vòi phun chính, tạo cột nước cao</li>
  <li><strong>Mid (250 Hz–4 kHz):</strong> Điều khiển nhóm vòi phun trung, tạo hiệu ứng sóng</li>
  <li><strong>Treble (4–20 kHz):</strong> Điều khiển vòi phun nhỏ và tốc độ đổi màu LED</li>
</ul>

<h2>Chuẩn IP68 — Vì Sao Quan Trọng?</h2>
<p>Tất cả linh kiện LED trong môi trường nước phải đạt chuẩn IP68 — mức bảo vệ cao nhất theo tiêu chuẩn IEC 60529. IP68 có nghĩa là thiết bị có thể ngâm liên tục trong nước ở độ sâu 1m hoặc hơn. Điều này đảm bảo tuổi thọ trên 10 năm ngay cả trong môi trường nước ngoài trời.</p>

<h2>Lợi ích thực tế</h2>
<p>Với công nghệ đồng bộ âm nhạc, mỗi buổi trình diễn nhạc nước trở nên độc đáo và không lặp lại. Hệ thống phản ứng với âm nhạc theo thời gian thực, tạo ra trải nghiệm sống động khiến người xem không thể rời mắt.</p>`,
    coverImageUrl: IMG.blog_led_sync,
    tags: ["Công nghệ", "LED RGB", "Kỹ thuật"],
    authorName: "Smart Fountain",
    isPublished: true,
    publishedAt: new Date("2026-05-10"),
  },
  {
    title: "Hướng Dẫn Bảo Trì Nhạc Nước Định Kỳ: 5 Bước Đơn Giản Giúp Hệ Thống Bền 10+ Năm",
    slug: "huong-dan-bao-tri-nhac-nuoc-dinh-ky",
    summary:
      "Bảo trì đúng cách là chìa khóa để nhạc nước hoạt động ổn định, tiết kiệm chi phí sửa chữa về lâu dài. Hãy cùng tìm hiểu quy trình bảo trì 5 bước chuẩn chuyên nghiệp.",
    content: `<h2>Tại Sao Bảo Trì Định Kỳ Quan Trọng?</h2>
<p>Hệ thống nhạc nước hoạt động trong môi trường nước liên tục, tiếp xúc với bụi bẩn, rêu tảo và khoáng chất. Nếu không bảo trì đúng cách, đầu vòi phun có thể bị tắc, máy bơm quá tải và đèn LED giảm tuổi thọ nhanh chóng.</p>

<h2>5 Bước Bảo Trì Định Kỳ</h2>

<h3>Bước 1: Kiểm tra hàng tuần (15 phút)</h3>
<p>Quan sát trực quan toàn bộ hệ thống khi đang hoạt động. Kiểm tra xem tất cả vòi phun có hoạt động đều không, đèn LED có sáng đủ không, âm thanh máy bơm có bình thường không.</p>

<h3>Bước 2: Vệ sinh lọc bơm hàng tháng</h3>
<p>Tắt điện hoàn toàn trước khi thao tác. Tháo lưới lọc đầu hút máy bơm, rửa sạch bằng nước sạch. Kiểm tra cánh bơm có bị kẹt rong rêu không.</p>

<h3>Bước 3: Súc xả đầu vòi phun (3 tháng/lần)</h3>
<p>Tháo từng đầu vòi, ngâm trong dung dịch axit citric loãng 30 phút để hòa tan cặn canxi. Dùng kim nhỏ thông các lỗ phun bị tắc. Lắp lại và kiểm tra góc phun.</p>

<h3>Bước 4: Kiểm tra hệ thống điện (6 tháng/lần)</h3>
<p>Đây là bước quan trọng nhất về an toàn. Kiểm tra tất cả gioăng chống nước của hộp điều khiển, đầu nối cáp điện dưới nước. Đo điện trở cách điện.</p>

<h3>Bước 5: Vệ sinh bể nước và thay nước (6-12 tháng)</h3>
<p>Bơm cạn bể, vệ sinh đáy bể bằng bàn chải cứng và chất tẩy rêu. Thay toàn bộ nước mới, pha thêm hóa chất chống rêu tảo.</p>`,
    coverImageUrl: IMG.blog_maintenance,
    tags: ["Bảo trì", "Hướng dẫn", "Mẹo hay"],
    authorName: "Smart Fountain",
    isPublished: true,
    publishedAt: new Date("2026-05-20"),
  },
  {
    title: "Xu Hướng Thiết Kế Nhạc Nước 2025: Tối Giản, Thông Minh & Bền Vững",
    slug: "xu-huong-thiet-ke-nhac-nuoc-2025",
    summary:
      "Năm 2025 chứng kiến sự chuyển dịch mạnh mẽ trong thiết kế nhạc nước: từ hoành tráng phô trương sang tinh tế tối giản, từ điều khiển thủ công sang AI tự động, và quan tâm hơn đến hiệu quả sử dụng nước.",
    content: `<h2>1. Xu Hướng Tối Giản (Minimalist)</h2>
<p>Trái với phong trào "nhiều hơn là tốt hơn" những năm 2010, năm 2025 các nhà thiết kế cảnh quan cao cấp đang ưa chuộng triết lý "ít nhưng tinh". Một đài phun nước với 5 vòi phun tinh tế, được chiếu sáng hoàn hảo còn gây ấn tượng mạnh hơn hệ thống 50 vòi hỗn loạn.</p>

<h2>2. Tích Hợp Smart Home & IoT</h2>
<p>Nhạc nước không còn là thiết bị độc lập. Xu hướng tích hợp với hệ sinh thái Smart Home đang bùng nổ: kết nối với Google Home, Apple HomeKit, điều khiển bằng giọng nói, tự động bật tắt theo cảm biến ánh sáng và nhiệt độ môi trường.</p>

<h2>3. Công Nghệ Tiết Kiệm Nước</h2>
<p>Với biến đổi khí hậu ngày càng nghiêm trọng, các giải pháp tiết kiệm nước trở thành yêu cầu bắt buộc. Hệ thống tái tuần hoàn nước khép kín, cảm biến bay hơi tự điều chỉnh lưu lượng, và bể ngầm thu gom nước mưa đang được tích hợp vào thiết kế mới.</p>

<h2>4. Vật Liệu Bền Vững</h2>
<p>Inox 316L thay thế inox 304 thông thường để chống ăn mòn tốt hơn trong môi trường nước. Composite carbon fiber nhẹ và bền thay thế bê tông truyền thống cho các cấu kiện trang trí.</p>`,
    coverImageUrl: IMG.blog_design_trend,
    tags: ["Xu hướng 2025", "Thiết kế", "Smart Home"],
    authorName: "Smart Fountain",
    isPublished: true,
    publishedAt: new Date("2026-06-01"),
  },
  {
    title: "Lắp Đặt Nhạc Nước Tại Nhà: Những Điều Cần Biết Trước Khi Quyết Định",
    slug: "lap-dat-nhac-nuoc-tai-nha-nhung-dieu-can-biet",
    summary:
      "Sở hữu đài phun nước nhạc nước tại nhà là giấc mơ của nhiều gia chủ. Nhưng trước khi đặt hàng, hãy cùng Smart Fountain tìm hiểu 7 yếu tố quan trọng để đảm bảo dự án thành công.",
    content: `<h2>1. Diện Tích Tối Thiểu</h2>
<p>Nhiều khách hàng lo lắng nhà nhỏ không đủ không gian. Thực tế, chỉ cần 1.5m² bạn đã có thể lắp đặt tiểu cảnh nhạc nước nhỏ gọn cho ban công. Diện tích lý tưởng cho trải nghiệm đầy đủ là từ 4m² trở lên.</p>

<h2>2. Nguồn Điện & Đấu Nối</h2>
<p>Hệ thống nhạc nước cần nguồn điện riêng biệt qua aptomat chuyên dụng. Không nên dùng ổ cắm thông thường. Công suất hệ thống nhỏ (dưới 5m²) thường từ 500W–1kW, tương đương 1 máy điều hòa nhỏ.</p>

<h2>3. Nguồn Nước & Cấp Thoát Nước</h2>
<p>Nhạc nước dùng hệ thống tuần hoàn kín — chỉ cần cấp nước 1 lần ban đầu và bù lượng bay hơi định kỳ (khoảng 50–100 lít/tháng tùy diện tích). Không cần ống cấp nước thường xuyên.</p>

<h2>4. Tiếng Ồn</h2>
<p>Máy bơm hiện đại rất yên tĩnh (<40 dB), nhỏ hơn tiếng điều hòa. Tiếng nước chảy tạo ra "white noise" thực sự giúp giảm stress và ngủ ngon hơn theo nghiên cứu khoa học.</p>

<h2>5. Chi Phí Vận Hành</h2>
<p>Hệ thống 5m² tiêu thụ khoảng 300–500W điện khi hoạt động. Nếu mở 4 tiếng/ngày, chi phí điện chỉ khoảng 50.000–80.000đ/tháng — rẻ hơn nhiều so với suy nghĩ của nhiều người.</p>`,
    coverImageUrl: IMG.blog_home_guide,
    tags: ["Hướng dẫn", "Nhà ở", "Mẹo chọn mua"],
    authorName: "Smart Fountain",
    isPublished: true,
    publishedAt: new Date("2026-06-05"),
  },
  {
    title: "IP68 Là Gì? Tại Sao Đây Là Tiêu Chuẩn Bắt Buộc Cho Mọi Thiết Bị Nhạc Nước",
    slug: "ip68-la-gi-tieu-chuan-bat-buoc-nhac-nuoc",
    summary:
      "IP68 không chỉ là con số trên catalog — đó là cam kết về độ an toàn và tuổi thọ thiết bị. Hiểu rõ tiêu chuẩn IP sẽ giúp bạn đưa ra quyết định đúng đắn khi đầu tư hệ thống nhạc nước.",
    content: `<h2>Tiêu Chuẩn IP (Ingress Protection) Là Gì?</h2>
<p>IP là viết tắt của "Ingress Protection" — tiêu chuẩn quốc tế IEC 60529 đánh giá khả năng bảo vệ thiết bị điện tử khỏi bụi và nước. Mã IP gồm 2 chữ số: chữ số đầu là mức bảo vệ bụi (0-6), chữ số sau là mức bảo vệ nước (0-9K).</p>

<h2>Phân Tích Mã IP68</h2>
<ul>
  <li><strong>6 (bụi):</strong> Hoàn toàn kín — không có bụi nào lọt vào được</li>
  <li><strong>8 (nước):</strong> Chịu được ngâm liên tục ở độ sâu trên 1 mét (nhà sản xuất công bố cụ thể)</li>
</ul>

<h2>Tại Sao IP67 Chưa Đủ?</h2>
<p>IP67 chỉ chịu được ngâm trong 1 mét nước tối đa 30 phút. Trong khi đó, đèn LED lắp dưới bể nước hoạt động liên tục 8-12 tiếng/ngày, ngày này qua ngày khác. Chỉ có IP68 mới đảm bảo tuổi thọ thực tế.</p>

<h2>Cách Kiểm Tra Thiết Bị IP68 Thật/Giả</h2>
<p>Thị trường có nhiều sản phẩm "giả IP68" giá rẻ. Cách nhận biết: thiết bị IP68 thật thường có gioăng silicon chạy kín toàn chu vi, vít inox không gỉ, và có chứng nhận kiểm thử từ bên thứ ba. Smart Fountain cam kết 100% linh kiện IP68 chính hãng có chứng nhận.</p>`,
    coverImageUrl: IMG.blog_ip68_tech,
    tags: ["Công nghệ", "IP68", "Tiêu chuẩn kỹ thuật"],
    authorName: "Smart Fountain",
    isPublished: true,
    publishedAt: new Date("2026-06-08"),
  },
  {
    title: "Case Study: Nhạc Nước Resort 5 Sao — Từ Bản Vẽ Đến Công Trình Hoàn Thiện",
    slug: "case-study-nhac-nuoc-resort-5-sao",
    summary:
      "Hành trình 4 tháng thiết kế và thi công hệ thống nhạc nước 120m² cho resort 5 sao tại Phú Quốc — những thách thức thực tế và bài học kinh nghiệm từ đội ngũ Smart Fountain.",
    content: `<h2>Bối Cảnh Dự Án</h2>
<p>Tháng 2/2024, chúng tôi nhận được yêu cầu từ resort 5 sao tại Phú Quốc: thiết kế hệ thống nhạc nước ngoài trời, diện tích 120m², phục vụ biểu diễn tối hàng đêm cho khách lưu trú. Deadline: 4 tháng để kịp mùa du lịch hè.</p>

<h2>Giai Đoạn 1: Khảo Sát & Thiết Kế (Tuần 1-4)</h2>
<p>Thách thức đầu tiên: nền đáy hồ không bằng phẳng, chênh lệch cao độ 35cm. Chúng tôi phải thiết kế hệ thống đường ống bù chênh lệch áp suất để đảm bảo tất cả vòi phun có chiều cao đồng đều. Phần mềm CFD (Computational Fluid Dynamics) được sử dụng để mô phỏng dòng chảy trước khi thi công.</p>

<h2>Giai Đoạn 2: Lập Trình Kịch Bản (Tuần 5-8)</h2>
<p>Đây là giai đoạn sáng tạo nhất. Đội lập trình viên của chúng tôi nghe hơn 200 bài nhạc để chọn ra 15 bài phù hợp nhất, rồi lập trình từng kịch bản cho từng bài. Mỗi kịch bản mất trung bình 3 ngày để lập trình và tinh chỉnh.</p>

<h2>Giai Đoạn 3: Thi Công & Lắp Đặt (Tuần 9-14)</h2>
<p>Thi công ban đêm để không ảnh hưởng hoạt động resort. 12 kỹ thuật viên làm việc từ 22:00 đến 5:00 sáng trong suốt 6 tuần. Tổng cộng 80 vòi phun, 120 đèn LED, 2 máy bơm 5.5kW và 1 bộ điều khiển trung tâm được lắp đặt.</p>

<h2>Kết Quả</h2>
<p>Buổi khai trương thu hút 500 khách và được chia sẻ rộng rãi trên mạng xã hội. Theo báo cáo của resort, tỷ lệ đặt phòng tăng 23% trong 3 tháng sau khai trương, và nhạc nước trở thành lý do số 1 khách lưu trú giới thiệu resort cho bạn bè.</p>`,
    coverImageUrl: IMG.blog_resort_case,
    tags: ["Case Study", "Resort", "Dự án thực tế"],
    authorName: "Smart Fountain",
    isPublished: true,
    publishedAt: new Date("2026-06-12"),
  },
];

// ─── LEADS (dữ liệu test) ────────────────────────────────────────────────────
const leads = [
  {
    fullName: "Nguyễn Văn An",
    phone: "0901234567",
    location: "Quận 7, TP. Hồ Chí Minh",
    serviceType: "CUSTOM_AZ",
    areaSize: "MEDIUM",
    note: "Sân vườn biệt thự khoảng 15m², muốn có nhạc nước LED đổi màu theo nhạc",
    status: "NEW",
  },
  {
    fullName: "Trần Thị Bình",
    phone: "0912345678",
    location: "Hải Châu, Đà Nẵng",
    serviceType: "READY_MADE",
    areaSize: "SMALL",
    note: "Ban công chung cư 3m², xem mẫu Compact Circle",
    status: "CONTACTED",
  },
  {
    fullName: "Lê Hoàng Cường",
    phone: "0987654321",
    location: "Cầu Giấy, Hà Nội",
    serviceType: "CUSTOM_AZ",
    areaSize: "LARGE",
    note: "Resort nghỉ dưỡng khu vực Ba Vì, diện tích bể 80m²",
    status: "NEW",
  },
  {
    fullName: "Phạm Minh Đức",
    phone: "0978123456",
    location: "Bình Chánh, TP. Hồ Chí Minh",
    serviceType: "DEVICE_ONLY",
    areaSize: "SMALL",
    note: "Tự lắp, cần tư vấn bộ điều khiển và vòi phun",
    status: "CONTACTED",
  },
  {
    fullName: "Vũ Thanh Hà",
    phone: "0965432187",
    location: "Thuận An, Bình Dương",
    serviceType: "READY_MADE",
    areaSize: "MEDIUM",
    note: "Khu thương mại nhỏ, muốn tiểu cảnh nước ở sảnh tầng 1",
    status: "NEW",
  },
];

// ─── MAIN ────────────────────────────────────────────────────────────────────
async function main() {
  console.log("🌊 Smart Fountain — Seeding test data...\n");

  // Xóa dữ liệu cũ
  console.log("🗑  Clearing existing data...");
  await prisma.lead.deleteMany();
  await prisma.post.deleteMany();
  await prisma.designTemplate.deleteMany();
  await prisma.project.deleteMany();

  // Projects
  console.log("🏗  Seeding projects...");
  for (const p of projects) {
    await prisma.project.create({ data: p });
    console.log(`   ✓ ${p.title}`);
  }

  // Templates
  console.log("\n🎨 Seeding design templates...");
  for (const t of templates) {
    await prisma.designTemplate.create({ data: t });
    console.log(`   ✓ ${t.title}`);
  }

  // Posts
  console.log("\n📝 Seeding blog posts...");
  for (const post of posts) {
    await prisma.post.create({ data: post });
    console.log(`   ✓ ${post.title.substring(0, 60)}...`);
  }

  // Leads
  console.log("\n📋 Seeding leads...");
  for (const lead of leads) {
    await prisma.lead.create({ data: lead });
    console.log(`   ✓ ${lead.fullName} — ${lead.serviceType}`);
  }

  console.log("\n✅ Seed hoàn tất!");
  console.log(`   Projects:  ${projects.length}`);
  console.log(`   Templates: ${templates.length}`);
  console.log(`   Blog posts: ${posts.length}`);
  console.log(`   Leads:     ${leads.length}`);
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

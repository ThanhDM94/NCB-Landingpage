# NCB Landing Page — Mã nguồn Website Ngân hàng TMCP Quốc Dân

Dự án chuyển đổi giao diện từ Figma Design sang mã nguồn Web hoàn chỉnh chuẩn công nghệ hiện đại (**HTML5, CSS3, JavaScript ES6+**), phong cách **Modern Minimalist** với đầy đủ các hiệu ứng tương tác cao cấp.

---

## 📁 Cấu trúc thư mục Source Code

```
ncb-landing-page/
├── index.html              # Trang chủ HTML5 với chú thích chi tiết từng section
├── css/
│   └── style.css           # Toàn bộ CSS, hệ thống biến CSS Tokens, Grid & Media Queries
├── js/
│   └── main.js             # Logic tương tác, bảng tính tài chính, hiệu ứng 3D Tilt, Scroll Reveal
├── assets/
│   └── images/             # Hình ảnh mẫu chất lượng cao
│       ├── hero_lifestyle.jpg          # Ảnh Key Visual nghỉ dưỡng Sun World cao cấp
│       ├── priority_lifestyle.jpg      # Ảnh phòng chờ thương gia / VIP Lounge
│       ├── news_card.jpg               # Ảnh tin tức ưu đãi thẻ Visa Sun Signature
│       ├── news_mobile.jpg             # Ảnh ngân hàng số NCB iziMobile
│       └── news_finance.jpg            # Ảnh giải pháp tài chính
└── README.md               # Tài liệu hướng dẫn sử dụng và triển khai
```

---

## 🎨 Hệ thống Thiết kế & CSS Tokens

Các biến CSS được đặt tại `:root` trong file `css/style.css` để bạn dễ dàng sửa đổi sau này:
- **Màu chủ đạo (Main Color):** `--color-brand-primary: #003B73` (Xanh Navy đậm)
- **Màu phụ (Sub Color):** `--color-accent: #E31837` (Đỏ NCB)
- **Màu trung tính:** Thang màu Gray từ `--color-gray-50` đến `--color-gray-900`
- **Màu điểm nhấn:** `--color-gold-400: #D7B45F` (Ánh vàng Champagne cho Sun Group & Priority)

---

## 📐 Hệ thống Lưới Responsive (Grid Specifications)

Được cấu hình chính xác theo đúng yêu cầu:
- **Desktop (>= 1024px):** Lưới 12 cột, `Padding: 64px`, `Gap: 24px`, Container tối đa `1312px`.
- **Tablet (768px - 1023px):** Lưới 8 cột, `Padding: 48px`, `Gap: 24px`.
- **Mobile (< 768px - Mobile First):** Lưới 4 cột, `Padding: 24px`, `Gap: 24px`.

---

## ✨ Các Hiệu ứng Kỹ thuật & Tương tác

1. **Tăng khoảng cách (Gap) giữa các Section lên 140%:**
   - Khoảng đệm Section Desktop tăng từ `96px` lên `135px` (140%).
   - Khoảng đệm Mobile/Tablet tăng từ `64px` lên `90px` (140%).
   - Khoảng đệm của Promo Carousel tăng từ `60px` lên `84px` (140%), mang lại không gian thị giác thoáng đãng, phân cấp thị giác rõ ràng và hiện đại.

2. **Hero-Banner Chuỗi 4 Sự Kiện Cuộn Tuần Tự (Scroll-Driven Sequence 400vh):**
   - Đã bỏ hình ảnh thẻ ngân hàng ở giữa Hero theo yêu cầu; nội dung thông điệp mở rộng toàn cảnh.
   - Khi người dùng cuộn chuột, hệ thống lần lượt chuyển đổi mượt mà qua 4 banner sự kiện lớn:
     - **01 • Thẻ Visa Sun Signature & Sun Group:** Đặc quyền ẩm thực, giải trí và nghỉ dưỡng.
     - **02 • Tiết kiệm An Phát Siêu Đặc Quyền:** Lãi suất vượt trội tới 6.5%/năm.
     - **03 • Chuyển Tiền Quốc Tế Siêu Tốc:** Phí 0 đồng, kết nối Swift toàn cầu.
     - **04 • Vinh Danh Đối Tác & Tri Ân Khách Hàng:** Quà tặng tri ân và sự kiện uy tín.
   - **Cuộn hết cả 4 banner mới chuyển sang Section tiếp theo**, mang lại trải nghiệm tương tác liền mạch, trực quan.
   - Tích hợp thanh chỉ báo bước Stepper (01, 02, 03, 04) cho phép click để nhảy nhanh đến từng sự kiện.

3. **Quick Services Căn Giữa Tuyệt Đối & Ghim Đáy (Tự động ẩn khi cuộn qua):**
   - Được căn giữa tuyệt đối 100% bằng auto-margin (`left: 0; right: 0; margin-inline: auto`), khắc phục hoàn toàn hiện tượng lệch sang phải.
   - Ghim cố định cách đáy banner `48px` trong suốt thời gian người dùng tương tác với Hero.
   - Khi cuộn chuyển tiếp sang Section tiếp theo, Quick Services tự động mờ dần và ẩn biến mất mượt mà.
   - Toàn bộ Icon thiết kế dạng Stroke 2 màu nhận diện chuẩn: Xanh Navy (`#003B73`) và Đỏ (`#E31837`).

4. **Nâng Cấp Hệ Thống Hình Ảnh Thực Tế Toàn Website:**
   - **Thẻ bổ trợ:** Bổ sung ảnh thực tế cao cấp cho từng dòng thẻ (`card_paradise.jpg` cho Sun Paradise Land, `card_tuhao.jpg` cho Visa Tự Hào, `card_priority_infinite.jpg` cho Priority Infinite).
   - **Ước tính tài chính:** Bổ sung ảnh đời thực gia đình an tâm tích lũy (`savings_wealth.jpg`).
   - **Ngân hàng số:** Bổ sung ảnh thanh toán quét mã QR thông minh trên điện thoại (`digital_lifestyle.jpg`).

5. **Thiết Kế Lại Phần "Đặc Quyền Xứng Tầm" Chuẩn Key Visual & Design System:**
   - Lấy cảm hứng từ hệ sinh thái nghỉ dưỡng Sun Group và tông màu Hoàng gia Midnight Navy (`#000E21`) kết hợp Ánh vàng Sun Group (`#D7B45F`).
   - Lưới 4 Trụ Cột Đặc Quyền Thượng Lưu (4 Luxury Pillars):
     1. **Kiệt tác Nghỉ dưỡng & Ẩm thực 5 Sao:** InterContinental Danang, JW Marriott Phu Quoc, ẩm thực Michelin.
     2. **Phòng chờ Thương gia Toàn cầu:** Hơn 1.200 phòng chờ quốc tế & quốc nội, Fast-track check-in.
     3. **Quản lý Gia sản Chuyên biệt:** Giám đốc quản lý tài sản riêng, thiết kế danh mục may đo, lãi suất ưu đãi đặc quyền.
     4. **Sân Golf Quốc tế & Concierge 24/7:** Ba Na Hills Golf Club, quản gia phong cách sống hỗ trợ toàn cầu 24/7.
   - Khung hành động Priority CTA Bar sang trọng kèm hotline VIP `1800 6166 (Nhánh 1)`.

---

## 🚀 Hướng dẫn Chạy và Public Website

### 1. Mở xem trực tiếp trên máy:
- Bạn chỉ cần nhấp đúp vào file `index.html` để mở trực tiếp trên bất kỳ trình duyệt nào (Chrome, Edge, Safari, Firefox).
- Hoặc dùng tiện ích **Live Server** trong VS Code để xem với tính năng tự động reload.

### 2. Triển khai Public (Deploy):
- **GitHub Pages:** Đẩy toàn bộ thư mục `ncb-landing-page` lên repository GitHub và bật GitHub Pages trong phần Settings.
- **Vercel / Netlify:** Kéo thả thư mục `ncb-landing-page` vào dashboard Netlify Drop hoặc import vào Vercel để nhận link public tức thì trong 30 giây.
- **Hosting cPanel / Nginx / Apache:** Upload toàn bộ các file trong thư mục này lên thư mục `public_html` trên hosting của bạn.

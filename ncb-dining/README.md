# NCB Dining Landing Page — Dự Án Demo Website Tinh Hoa Ẩm Thực

Mã nguồn Website hoàn chỉnh được phát triển chuẩn chỉ dựa trên wireframe Figma:
**NCB Dining · Trang chủ · VI · 1441** (`node-id=70-15`).

---

## 📁 Cấu Trúc Thư Mục Source Code (`ncb-dining/`)

```text
ncb-dining/
├── index.html              # Trang chủ Landing Page chuẩn Wireframe Figma (70:15)
├── gioi-thieu.html         # Trang Giới thiệu (Sứ mệnh & Đối tác LinkCare)
├── quyen-loi.html          # Trang Quyền lợi & Đặc quyền các hạng thẻ
├── nha-hang.html           # Trang Danh sách 50+ Nhà hàng đối tác (kèm bộ lọc & tìm kiếm)
├── dieu-khoan.html         # Trang Điều khoản & Điều kiện áp dụng
├── lien-he.html            # Trang Liên hệ & Đặt lịch tư vấn bàn ăn
├── huong-dan-booking.html  # Trang Hướng dẫn chi tiết 3 bước đặt bàn & FAQ
├── vercel.json             # File cấu hình deploy tự động lên Vercel
├── css/
│   └── style.css           # Toàn bộ CSS, Design Tokens, Grid, Animation & Responsive
├── js/
│   └── main.js             # Logic tương tác, Carousel Slider, Intersection Observer, Filter & Modal
└── assets/
    ├── images/             # Toàn bộ ảnh trích xuất từ Figma (Hero, Cards, Restaurants, Partners)
    └── icons/              # Toàn bộ vector icon SVG chuẩn theo từng nút bấm Figma
```

---

## ✨ Các Tính Năng & Kỹ Thuật Đã Tích Hợp

1. **Tách biệt rõ ràng HTML5, CSS3, JavaScript ES6+**:
   - Dễ dàng bảo trì, mở rộng và lưu trữ.
   - Thêm chú thích (comment) chi tiết ở từng phần mã nguồn.

2. **Hệ thống Hiệu ứng & Animation sống động**:
   - **Scroll-in / Scroll-out**: Tự động kích hoạt hiệu ứng xuất hiện (fade-in, slide-up, slide-left, scale-in) khi cuộn chuột qua từng section bằng `IntersectionObserver`.
   - **Text Shimmer Effect**: Hiệu ứng ánh kim lấp lánh trên các tiêu đề đặc quyền vàng hoàng gia.
   - **Parallax Art Deco Floating**: Hiệu ứng nền hoa văn Art Deco trôi nhẹ nhàng 3D mô phỏng đúng thiết kế Figma.
   - **Hero Carousel Banner**: Tự động chuyển đổi 3 banner với thanh tiến trình (progress line) và nút điều hướng mượt mà.
   - **Card Tiers Drag/Scroll**: Băng chuyền cuộn ngang các hạng thẻ hội viên (Classic, Gold, Platinum, Sun Signature).

3. **Bộ Lọc & Tìm Kiếm Nhà Hàng Tức Thì**:
   - Phân loại món ăn theo các danh mục: *Việt Nam, Nhật Bản, Quảng Đông, Âu/Steakhouse, Hải sản*.
   - Ô tìm kiếm thời gian thực theo tên nhà hàng và vị trí.
   - Hộp thoại Modal Popup xem thông tin chi tiết và đặt bàn nhanh.

4. **Đầy đủ 6 Trang Con Theo Header Menu**:
   - `gioi-thieu.html`
   - `quyen-loi.html`
   - `nha-hang.html`
   - `dieu-khoan.html`
   - `lien-he.html`
   - `huong-dan-booking.html`

5. **Đáp ứng hoàn hảo đa thiết bị (Responsive Mobile / Tablet / Desktop)**:
   - Tối ưu lưới 1440px theo wireframe Figma.
   - Mobile Navigation Drawer mượt mà trên điện thoại.

---

## 🚀 Hướng Dẫn Public Lên Vercel

### Cách 1: Sử dụng Vercel CLI (Khuyên dùng)
1. Mở terminal tại thư mục `ncb-dining`:
   ```bash
   cd "d:/Dự án/NCB Landingpage/ncb-dining"
   ```
2. Chạy lệnh:
   ```bash
   vercel
   ```
3. Chọn các tùy chọn mặc định để deploy tức thì lên môi trường Preview hoặc Production (`vercel --prod`).

### Cách 2: Đẩy lên GitHub và Import vào Vercel Dashboard
1. Tạo một repository mới trên GitHub và push thư mục `ncb-dining` lên.
2. Truy cập [vercel.com](https://vercel.com) -> New Project -> Chọn repo và bấm **Deploy**.
3. Website sẽ hoạt động ngay lập tức với SSL miễn phí và tốc độ cao qua Vercel Global Edge Network.

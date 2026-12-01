# NCB Dining Landing Page — Tinh Hoa Ẩm Thực, Trọn Vị Đặc Quyền

Mã nguồn Website Landing Page & hệ sinh thái trang con cho chương trình **NCB Dining** (Ngân hàng TMCP Quốc Dân NCB & LinkCare Group), phát triển thuần **HTML5, CSS3, JavaScript ES6+** tối ưu hiệu năng và sẵn sàng triển khai trực tiếp lên **GitHub & Vercel**.

---

## 📁 Cấu Trúc Thư Mục (`ncb-dining/`)

```text
ncb-dining/
├── index.html              # Trang chủ Landing Page (Hero Carousel, 3 Bước, Bento, 52 Đối tác, FAQ, Hạng thẻ)
├── gioi-thieu.html         # Trang Giới thiệu (Tầm nhìn, Sứ mệnh & Đối tác LinkCare)
├── quyen-loi.html          # Trang Quyền lợi & Bảng so sánh đặc quyền các hạng thẻ
├── nha-hang.html           # Trang Danh bạ 52 nhà hàng đối tác (kèm bộ lọc & tìm kiếm)
├── dieu-khoan.html         # Trang Điều khoản & Điều kiện áp dụng
├── lien-he.html            # Trang Liên hệ & Đặt lịch tư vấn bàn ăn
├── huong-dan-booking.html  # Trang Hướng dẫn chi tiết 3 bước đặt bàn & FAQ
├── vercel.json             # Cấu hình cleanUrls, cache & security headers cho Vercel
├── .gitignore              # Loại trừ file tạm OS, IDE và thư mục build/deploy
├── css/
│   └── style.css           # Design Tokens, Responsive Grid (1440px), Animation & Scroll Effects
├── js/
│   └── main.js             # Dữ liệu 52 nhà hàng, Carousel, Text/Scroll Effects, Filter, FAQ & Modal
└── assets/
    ├── images/             # Ảnh đã tối ưu dung lượng (Retina 2x, ~1.75 MB toàn bộ dự án)
    └── icons/              # Bộ vector icon SVG sắc nét
```

---

## ✨ Tính Năng Nổi Bật

1. **Header & Navigation Responsive**:
   - Thanh tiện ích (Hotline, ngôn ngữ) với lớp kính mờ full-width ở đầu trang và tự động chuyển nền đặc khi cuộn.
   - Thanh menu chính full-width chia đều 6 mục trên desktop và Navigation Drawer mượt mà trên thiết bị di động.

2. **Hero Banner Carousel 95vh (Content 4-Grid)**:
   - Chuyển đổi đồng bộ cả hình nền (crossfade + Ken Burns) và nội dung chữ trên cả 3 banner cùng thanh tiến trình tự động.

3. **Danh Mục 52 Nhà Hàng Đối Tác (4 Card / Hàng)**:
   - Phân bổ đầy đủ **52 nhà hàng** theo 5 nhóm ẩm thực (*Việt Nam (12), Nhật Bản (10), Quảng Đông (10), Âu / Steakhouse (11), Hải sản (9)*) với tỷ lệ ảnh 16:9 và Modal xem chi tiết đặt bàn.

4. **Section FAQ & Hạng Thẻ NCB**:
   - Danh sách 6 câu hỏi thường gặp dạng dropdown accordion căn giữa trang.
   - Băng chuyền cuộn ngang các hạng thẻ (*Classic, Gold, Platinum, Sun Signature*) hỗ trợ kéo chuột và ẩn thanh scroll.

5. **Text-effect, Animation & Scroll-effect**:
   - Thanh tiến trình đọc trang, parallax theo cuộn chuột, tách chữ hiển thị từng từ, hiệu ứng ánh kim shimmer, đếm số liệu và hỗ trợ `prefers-reduced-motion`.

---

## 🚀 Hướng Dẫn Đưa Lên GitHub & Triển Khai Vercel

### Cách 1: Import từ GitHub vào Vercel (Khuyên dùng)
1. Commit và đẩy mã nguồn lên GitHub:
   ```bash
   git add .
   git commit -m "Update NCB Dining landing page and optimize for production"
   git push origin main
   ```
2. Truy cập [vercel.com](https://vercel.com) → **Add New Project** → chọn repository GitHub.
3. Tại mục **Root Directory**, chọn **`ncb-dining`** (giữ Framework Preset là `Other`).
4. Bấm **Deploy** — Vercel sẽ tự động áp dụng `ncb-dining/vercel.json` (`cleanUrls`, cache bất biến cho `/assets/*`, security headers).

### Cách 2: Deploy trực tiếp qua Vercel CLI
```bash
cd ncb-dining
vercel --prod
```

# Ăn't — Gamify what you get to eat (v11: Full v9 + Standalone Analytics)

Ứng dụng web chọn món theo nhóm (mobile-responsive, song ngữ VI/EN) tích hợp **Supabase Realtime (Presence + Broadcast)**, **Host-only QR Code**, **Sound Effect đặc trưng từng món**, và **Web MVP Analytics riêng (`analytics.html`)** lưu vĩnh viễn trên Supabase Postgres.

## Cấu trúc thư mục
- `index.html`, `styles.css`, `app.js`: Web game chính (giữ trọn 100% tính năng & giao diện bản v9, đã gỡ nút/drawer MVP ra khỏi giao diện người chơi và tự động đẩy dữ liệu lên Supabase Postgres).
- `analytics.html`: Trang Web Analytics độc lập để xem toàn bộ chỉ số MVP từ mọi phòng/lượt chơi.
- `supabase_analytics.sql`: Đoạn SQL chạy 1 lần trong Supabase SQL Editor để tạo bảng `ant_analytics_sessions`.
- `assets/`: Ảnh thật của 12 món ăn và `chimpanzee.gif`.

## Cách triển khai (3 bước)
1. **Chạy SQL trên Supabase (1 lần duy nhất):** Mở Supabase Dashboard → **SQL Editor** → **New Query** → dán nội dung `supabase_analytics.sql` → bấm **Run**.
2. **Upload lên GitHub Pages:** Upload toàn bộ file và thư mục `assets/` lên nhánh `main` của repo.
3. **Truy cập:**
   - Web game cho người chơi: `https://<username>.github.io/<repo>/`
   - Web Analytics của riêng bạn: `https://<username>.github.io/<repo>/analytics.html`

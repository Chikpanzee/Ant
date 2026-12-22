# Ăn't — v12 (GPT-6 Luna AI Recommendation + Standalone Analytics)

## File trong gói ZIP
- `index.html`, `styles.css`, `app.js` (`?v=12`): Web game chính giữ trọn tính năng v11, đã tích hợp sẵn gọi Supabase Edge Function `recommend-food` (GPT-6 Luna) khi người chơi nhập ghi chú hoặc dị ứng khác.
- `recommend-food-edge-function.ts`: Code để dán vào Supabase -> Edge Functions -> `recommend-food`.
- `analytics.html`: Trang Web MVP Analytics riêng, tự đọc số liệu vĩnh viễn từ Supabase Postgres.
- `supabase_analytics.sql`: SQL tạo bảng `ant_analytics_sessions` và cấp quyền `GRANT`.

## Cách cập nhật nhanh
1. **GitHub Pages:** Giải nén và up đè `index.html`, `app.js` (và `styles.css`, `analytics.html` nếu chưa có) lên nhánh `main`. Giữ nguyên thư mục `assets/` cũ trên repo.
2. **Supabase Edge Function:** Tạo function `recommend-food`, dán code trong `recommend-food-edge-function.ts`, thêm secret `OPENAI_API_KEY` và tắt `Enforce JWT Verification`.

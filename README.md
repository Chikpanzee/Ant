# Ăn't — Gamify what you get to eat

Ứng dụng web chọn món theo nhóm (mobile-responsive, song ngữ VI/EN) tích hợp **Supabase Realtime (Presence + Broadcast)** và **QR Code** vào phòng trực tiếp.

## Cấu trúc thư mục
- `index.html`: Giao diện 7 màn hình chính.
- `styles.css`: CSS giao diện Neo-Brutalist, hiệu ứng chém Fruit Ninja và Jumpscare.
- `app.js`: Logic game, đồng bộ Supabase Realtime, QR Code và MVP Telemetry.
- `assets/`: Ảnh thật của 12 món ăn và GIF màn hình chờ (`chimpanzee.gif`).

## Cách đưa lên GitHub Pages
1. Tạo 1 repository mới (Public) trên GitHub.
2. Upload toàn bộ file trong thư mục này (`index.html`, `styles.css`, `app.js`, và thư mục `assets/`) lên nhánh `main`.
3. Vào **Settings → Pages → Build and deployment**: chọn **Source: Deploy from a branch**, nhánh **`main`**, thư mục **`/ (root)`** rồi bấm **Save**.
4. Chờ 1–2 phút, mở đường link `https://<ten-github>.github.io/<ten-repo>/` trên điện thoại và quét QR để chơi chung.

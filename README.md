# Adidadad/douluo-vn-scripts

Kho script & Worldbook phân phối qua CDN cho thẻ nhân vật **【Mira】Vũ Trụ Đấu La (Remote)**.

## Quy trình phát hành bản cập nhật mới
1. Ở thư mục chính của dự án, chạy:
   ```bash
   node build_remote_release.js 1.0.2
   ```
2. Đẩy code kèm tag phiên bản mới lên GitHub:
   ```bash
   cd remote_repo
   git add -A
   git commit -m "Release v1.0.2"
   git tag 1.0.2
   git push origin main --tags
   ```
3. Người chơi chỉ cần **F5 trình duyệt** tại SillyTavern để tự động nhận code mới & cập nhật Worldbook thông minh (giữ nguyên mục tự sửa).

# Cầu Gỗ Mưa

Tham chiếu [bài cộng](../../bai-10-cong-pham-vi-10-nika-mario/index.html) và [chuẩn cho bé lớp 1](../../BASELINE-TOAN-LOP-1-KY-1.md#phần-5-quy-chuẩn-đặc-thù-cho-học-sinh-lớp-1--âm-thanh-gemini-tts-chế-độ-đọc-font-cỡ-lớn--gameplay-ipad-pro-m4--macbook-air-m3).

- Tạo trò chơi trong `codex-quan-dao-mat-mau/`. Dùng Three.js có sẵn, khởi tạo WebGL 2 và camera trực giao.
- Dựng cảnh gỗ, nước, Codex và người dân bằng hình pixel nguyên bản. Tạo điểm chạm, kéo ván, trạng thái thiếu và đủ ván, mở đường sau khi đặt đúng.
- Phát lời Tí sau nút Chơi, cho nghe lại. Giữ chỉ dẫn ngắn trong cảnh và hiện kết quả cỡ lớn.
- Chạy kiểm thử quy tắc cầu, sau đó mở cảnh trong trình duyệt WebGL để kiểm tra chạm, kéo, kết quả và khôi phục checkpoint.
- Giữ game trong thư mục riêng để có thể gỡ liên kết vào game mà không ảnh hưởng ba game cũ.

Đã xác minh thao tác kéo ván, kết quả `5 + 3 = 8`, checkpoint sau cầu và lời thoại phát trong trình duyệt WebKit. Ở bố cục 1194 × 834, lượt kiểm thử cuối đo khoảng 60 fps khi cảnh cầu mở và sau khi ổn định.

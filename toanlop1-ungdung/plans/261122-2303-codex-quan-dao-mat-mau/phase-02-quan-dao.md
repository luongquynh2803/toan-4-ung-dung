# Quần đảo và kiểm thử

Tham chiếu [ba game lớp 1](../../index.html) và kế hoạch [cảnh đầu](phase-01-cau-go-mua.md).

- Đi tiếp từ cầu qua bến gỗ, vườn, làng đèn, xưởng, đảo xúc xắc và hải đăng. Chuyển các bài cũ thành hành động có kết quả trong cảnh.
- Lưu các nhiệm vụ đã xong và nâng cấp, cho đi lại qua vùng đã mở. Tạo đường dẫn từ trang lớp 1.
- Kiểm thử các biến thể hợp lệ, thao tác sai có thể sửa, lưu và khôi phục, âm thanh, bố cục ngang và luồng đầu-cuối.
- Giữ `smoke_check_lop1.py` chạy được. Dùng kết quả trên trình duyệt và thiết bị thật khi có, ghi rõ phần còn thiếu xác minh.

## Kiểm thử

- 21 kiểm thử Node đạt, gồm đủ 14 nhiệm vụ, các cặp que hợp lệ và 42 tệp thoại AAC.
- Kiểm thử cú pháp của trang lớp 1 và ba game cũ đạt.
- Chạy đầu-cuối bằng WebKit trên Mac ở 1194 × 834 với Đèn Soi và 1376 × 1032 với Găng Kéo. Cả hai lượt đều tới lễ hội, tải lại giữa chừng và tải lại sau khi hoàn thành.
- Cảnh cầu đo khoảng 60 fps khi ổn định ở cả hai kích thước. Lượt chạy đầu-cuối ở 1376 × 1032 từng đo khoảng 30 fps trong các khung hình đầu sau khi mở cảnh.
- Chưa đo cảm ứng và hiệu năng trên iPad Pro M4 vật lý.

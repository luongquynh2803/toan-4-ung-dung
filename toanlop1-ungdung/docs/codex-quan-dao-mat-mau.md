# CODEX — Quần Đảo Mất Màu

RPG pixel 2.5D cho Toán lớp 1. Mở trang Toán lớp 1 qua HTTP rồi chọn **CODEX — Quần Đảo Mất Màu**. Đường dẫn trực tiếp là `/codex-quan-dao-mat-mau/`.

Trên iPad Pro M4, xoay ngang và chạm **Chơi** để bắt đầu có tiếng. Chạm mặt đất để di chuyển, theo Tí hoặc chọn **Đi tiếp**. Chạm trực tiếp vào vật thể. Các tấm ván, quả táo, phần ăn và viên sáng cũng kéo được vào đích. Dùng nút tai nghe để nghe lại lời vừa phát. Tiến độ lưu trên trình duyệt sau mỗi nhiệm vụ.

Lần đầu chơi, Tí kể vì sao quần đảo mất màu, cách giúp dân làng và vì sao cần thắp lại hải đăng. Ba cảnh mở đầu kéo dài khoảng 30 giây. Bé có thể nghe lại, chuyển cảnh hoặc bỏ qua. Ở màn hình tiêu đề, **Tiếp tục** vào thẳng nhiệm vụ đã lưu và **Nghe chuyện** mở lại đoạn kể.

Khi mở nhiệm vụ, Codex và Tí đứng cạnh khu thao tác để bé nhìn trọn câu đố.

Ở Đội Thủy Thủ, thẻ **Nam** và **Nữ** có màu và biểu tượng riêng. Bé có thể chạm từng bạn để nghe, tìm Việt qua khăn vàng và thẻ tên, rồi bấm **Bạn nam** để tách hàng trước khi đếm.

## Hành trình

| Nội dung | Nhiệm vụ |
| --- | --- |
| Cộng trong phạm vi 10 | Sửa Cầu Gỗ Mưa, đổi hai nhóm gỗ, thử giỏ rỗng, ghép ba nhóm pin. |
| Trừ và liên hệ cộng–trừ | Chia phần ăn, hái táo, giữ hoặc tắt nến, gửi kiện tiếp tế, sửa phép tính bằng que. |
| Hình học và định hướng | Rút que để giữ hai hình vuông, tách và đếm khối, xem ba mặt xúc xắc, tìm Việt theo thứ tự từ trái sang phải. |
| Đoạn kết | Chia ánh sáng cho hải đăng và bến thuyền, rồi xem thuyền cập bến. |

Sau khi sửa cầu, bé có thể chọn Đèn Soi hoặc Găng Kéo để tìm một viên màu. Sau lễ hội, nút **Dạo đảo** đưa bé trở lại quần đảo đã được sửa.

## Mã nguồn và kiểm thử

- [Trang game](../codex-quan-dao-mat-mau/index.html) mở giao diện và bộ Three.js có sẵn. [Cảnh 3D](../codex-quan-dao-mat-mau/world.mjs) dựng địa hình, hình pixel, camera và chuyển động. [Nhiệm vụ](../codex-quan-dao-mat-mau/quests.mjs) giữ luật toán và điều kiện hoàn thành.
- [Lời thoại](../codex-quan-dao-mat-mau/narration.mjs) đi cùng các tệp AAC trong thư mục `codex-quan-dao-mat-mau/audio/`. Các câu đếm dùng lại tệp giọng đọc số của game lớp 1.
- Chạy `node --test codex-quan-dao-mat-mau/quests.test.mjs` và `python3 smoke_check_lop1.py`.
- Khi máy chủ lớp 1 chạy trên cổng 8081, có thể chạy [kịch bản trình duyệt cmux](../codex-quan-dao-mat-mau/browser-smoke.js) trong tab kiểm thử riêng. Kịch bản bắt đầu lại tiến độ CODEX trên `localhost:8081` để đi từ trang chủ đến hải đăng.

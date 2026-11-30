# ĐẠI HẢI TRÌNH ÁNH SÁNG — Hạm Đội Nika & Vương Quốc Nấm

Game RPG 3D Stylized Diorama (WebGL 2 + Three.js) cho Toán lớp 1 Học kỳ 1, nâng cấp toàn diện về đồ hoạ 3D, cốt truyện chiêu mộ anh hùng và độ thử thách (Thử Phá 3D, Khiên Sao, Mini-Boss & Đại Chiến Trùm Imu 3 pha) dựa trên game tham chiếu [CODEX — Quần Đảo Mất Màu](codex-quan-dao-mat-mau.md) và [chuẩn Toán Lớp 1 Kỳ 1](../BASELINE-TOAN-LOP-1-KY-1.md).

Mở trang chủ Toán lớp 1 qua HTTP (`http://localhost:8081/` hoặc IP LAN/Tailscale trên iPad) rồi chọn thẻ **ĐẠI HẢI TRÌNH ÁNH SÁNG**. Đường dẫn trực tiếp là `/dai-hai-trinh-anh-sang/`.

## Cách chơi (iPad Pro M4 & MacBook)

- Chọn chế độ **🌟 Phiêu Lưu (Chuẩn SGK)** hoặc **🔥 Vua Hải Tặc (Thử thách cao)** ngay ở màn hình chào, chạm **Ra Khơi ▶** để mở khóa âm thanh tiếng Việt và xem 3 cảnh mở đầu.
- Chạm mặt đất để Luffy và đội hình đồng đội di chuyển, bấm nút nổi `!` trên Rô-bốt Toán 1 hoặc bấm **Đi tiếp ▶** để vào chặng mới.
- Thao tác trực tiếp: chạm hoặc **kéo thả** ván gỗ, đùi thịt, quả táo, tấm kính hình học, viên Ngọc Mặt Trời vào đích.
- Mỗi chặng có **3 Khiên Sao** (`⭐⭐⭐`): làm đúng ngay đạt 3 sao; chạm nhầm hoặc kích hoạt **Thử Phá 3D** sẽ hiện lời giải thích vật lý 3D kèm giọng đọc (tối thiểu vẫn giữ 1 sao, không bao giờ Game Over gây nản cho bé 6 tuổi).
- Nút **🏠 / 📹** đổi nhanh giữa chế độ tên nhân vật **Ở Nhà** (Luffy, Mario, Sanji, Zoro, Pikachu, Franky, Imu) và **Quay YouTube** (tên sạch bản quyền), đồng bộ `bg3d_alias_mode` với toàn bộ dự án.
- Sau khi thắng Trùm Imu, bấm **Dạo 5 Hòn Đảo ▶** để dạo tự do khắp 5 hòn đảo và bấm nút xem **Tuyệt Chiêu 3D** của Nika, Mario, Sanji, Zoro.

## Hành trình 5 Quần Đảo × 16 Chặng

| Quần Đảo | Anh hùng gia nhập | Nhiệm vụ & Kiến thức Toán Lớp 1 |
| :--- | :--- | :--- |
| **1. Đảo Nấm Mưa Bão** | **Mario** | 1. Cầu Ống Xanh (`5 + 3 = 8` / `4 + 4 = 8`) · Xưởng Bảo Vật (**Kính Soi Nami** hoặc **Găng Cao Su Luffy**) · 2. Khay Gạch `[?]` (`2 + 4 = 6` + Thử Phá tràn khay) · 3. Bàn Xoay Giao Hoán (`2 + 5 = 5 + 2 = 7`) · 4. **Mini-Boss Bẫy Imu** (Giỏ rỗng `6 + 0 = 6` & bẫy dấu `+` vs `−`). |
| **2. Vịnh Bếp Lửa** | **Sanji** (+ **T-Rex**) | 5. Tiệc Đùi Thịt (`6 − 4 = 2`) · 6. Vườn Táo T-Rex (`7 − 2 = 5` + cảnh báo hái lố) · 7. Bánh Kem 2 Đợt (`8 − 0 = 8`, `8 − 8 = 0`, `6 − 1 − 2 = 3`) · 8. Kho Gia Đình Số (`4 + 3 = 7`, `7 − 3 = 4`). |
| **3. Đấu Trường Wano** | **Zoro** | 9. Tên Lửa 3 Tầng (`3 + 2 + 3 = 8` có tổng trung gian `5`) · 10. Cổng Hình Phẳng (Thử Phá Hình Bình Hành / Hình Thang; chế độ Vua Hải Tặc thêm Hình Vuông xoay 45°) · 11. Trảm Que `9 − 8 = 9 → 9 − 0 = 9` · 12. Lưới 12 Que `2×2` giữ đúng 2 hình vuông. |
| **4. Xưởng Sấm Sét** | **Pikachu** & **Franky** | 13. Bảo Toàn 8 Khối (Tách rời 3D + chạm in số `1..8` lên mặt khối) · 14. Xúc Xắc 3 Mặt (**Trên 5 · Trước 6 · Phải 4**) · 15. Đội Thủy Thủ & Việt (lọc Bạn Nam, đếm từ trái sang phải ra thứ 3). |
| **5. Hải Đăng Mặt Trời** | **Luffy Gear 5 Nika** | 16. **Đại Chiến Trùm Imu 3 Pha**: Pha 1 so sánh biểu thức (`7 > 2 + 4`, Vua Hải Tặc thêm `2 = 10 − 8`) → Pha 2 hình ẩn (`● + ● = 10`, `8 − 5 = ▲`) → Pha 3 nạp Hải Đăng & Bến Tàu (`6 + 4 = 10`) → Lễ hội Pháo Hoa 3D & Tàu Thousand Sunny cập bến. |

## Mã nguồn

- [Trang game](../dai-hai-trinh-anh-sang/index.html) & [Giao diện](../dai-hai-trinh-anh-sang/game.css)
- [Lõi Toán & RPG](../dai-hai-trinh-anh-sang/quests.mjs) (state machine thuần cho 16 chặng, 2 chế độ, Khiên Sao, Thử Phá 3D, lưu/khôi phục `localStorage`)
- [Nhân vật 3D & Tuyệt Chiêu VFX](../dai-hai-trinh-anh-sang/characters3d.mjs)
- [Thế giới 3D Diorama WebGL 2](../dai-hai-trinh-anh-sang/world.mjs)
- [Điều phối game](../dai-hai-trinh-anh-sang/game.mjs)
- [Lời thoại](../dai-hai-trinh-anh-sang/narration.mjs), [Âm thanh & SFX](../dai-hai-trinh-anh-sang/audio.mjs), [Script sinh giọng Gemini TTS](../dai-hai-trinh-anh-sang/generate_voice_m4a.py) và 67 tệp `.m4a` trong `dai-hai-trinh-anh-sang/audio/` (65 tệp Gemini 2.5 Flash TTS giọng `Aoede`, 2 tệp fallback macOS `Linh`).

## Kết quả tự kiểm (5 Cổng Kiểm Định — PASS 100%)

1. **Goal 1 — Unit Tests Toán & RPG (`node --test dai-hai-trinh-anh-sang/quests.test.mjs`)**: **42/42 PASS** (đủ 16 chặng ở cả 2 chế độ Phiêu Lưu & Vua Hải Tặc, 5 kịch bản Thử Phá 3D, vét cạn mọi cặp nghiệm lưới 12 que `2×2`, lưu/khôi phục lỗi, đổi tên alias, và toàn bộ 67 tệp `.m4a` hợp lệ).
2. **Goal 2 — Cú pháp & Không hồi quy**: `node --check` sạch 100% toàn bộ `.mjs`; `python3 smoke_check_lop1.py` đạt 100%; `node --test codex-quan-dao-mat-mau/quests.test.mjs` vẫn đạt **22/22 PASS**.
3. **Goal 3 — E2E WebGL 2 trên `cmux browser` (`dai-hai-trinh-anh-sang/browser-smoke.js`)**:
   - Lượt 1 — Khung hình **iPad Pro M4 ngang (`1194 × 834`)**, chế độ **Phiêu Lưu**, Bảo vật **Kính Soi Nami**: đi trọn từ trang chủ → Prologue → kéo-thả ván cầu → kích hoạt & phục hồi cả 5 chế độ Thử Phá → reload giữa chừng giữ checkpoint `next=7` → đánh bại Trùm Imu 3 pha → Dạo đảo; **0 page errors, 0 console errors**, WebGL 2.0, **60 fps đầu cảnh (`p95 = 18ms`) & 60 fps ổn định (`p95 = 18ms`)**.
   - Lượt 2 — Khung hình **MacBook (`1376 × 1032`)**, chế độ **Vua Hải Tặc**, Bảo vật **Găng Cao Su Luffy**: PASS trọn 16 chặng nâng cao; **0 page errors, 0 console errors**, **60 fps đầu cảnh (`p95 = 18ms`) & 60 fps ổn định (`p95 = 18ms`)**.
4. **Goal 4 — Kiểm định thị giác qua 5 ảnh chụp màn hình**: Đã tự mở kiểm tra trực tiếp 5 mốc (`01-title`, `02-bridge-mario`, `03-wano-zoro-squares`, `04-boss-imu`, `05-festival-ending`), phát hiện & sửa triệt để 2 vòng tinh chỉnh (vị trí tàu Thousand Sunny sau cầu, vị trí Trùm Imu & Rô-bốt Toán 1 không chạm UI, chống vỡ dòng thanh HUD, hàng bi bàn cân dễ đếm, nền ngọc Hải Đăng tương phản cao) rồi chụp kiểm tra lại đạt 100%.
5. **Giới hạn xác minh**: Toàn bộ kiểm thử trình duyệt và đo hiệu năng WebGL 2 được thực hiện tự động trên Mac qua `cmux browser` ở độ phân giải iPad Pro M4 (`1194 × 834`) và MacBook (`1376 × 1032`); trải nghiệm chạm đa điểm vật lý và loa ngoài trên iPad Pro M4 thật chờ kiểm chứng khi mở trực tiếp trên máy.

# Bản mô tả công việc (BRIEF): Bài học Toán Lớp 4 Ứng Dụng

> Đọc tệp này trước khi dựng bất kỳ bài học mới nào trong `toan-4-ung-dung/`.
> Phương pháp kế thừa từ `BRIEF.md` và `docs/he-thiet-ke.md` của dự án `nclamvn/bai-giang` (Sáng Ăn Khoai), được tối ưu hóa cho tâm lý nhận thức của **học sinh lớp 4 (9–10 tuổi)** và chương trình **Toán 4 – NXB Giáo dục Việt Nam (GDPT 2018)**.

---

## 1. Triết lý Sư phạm: "Mô hình trước, Công thức sau — Hiểu tại sao trước khi tính"

1. **Không làm phiếu bài tập điện tử**: Không bao giờ mở đầu bằng câu hỏi trắc nghiệm khô khan kiểu *"Tính 125 + 75 = ?"*. Mọi bài học phải bắt đầu bằng một **Vai trò thực tế** (Kỹ sư phóng tên lửa, Huấn luyện viên bóng đá, Kiến trúc sư Lego, Điều phối viên đội xe).
2. **Số liệu có neo thực tế**:
   - Tiền tệ dùng mệnh giá VNĐ thực tế (`10.000đ`, `50.000đ`, `100.000đ`...).
   - Kích thước gắn với vật thật mà trẻ lớp 4 hình dung được: viên gạch Lego, mặt bàn học ($\text{dm}^2, \text{cm}^2$), sân bóng đá mini ($\text{m}, \text{m}^2$), khối lượng tầng tên lửa đẩy ($\text{kg}, \text{tấn}$).
3. **Tách lõi Toán học (`kin`) khỏi Giao diện (`render`)**:
   - Mọi thanh trượt, nút bấm đều đi qua hàm tính toán chuẩn. Khi bé thay đổi 1 đầu vào, **hình vẽ minh họa + bảng số liệu + lời nhận xét thực tế** phải cập nhật tức thì trong cùng một khung hình.
4. **Bắt buộc có chế độ "Thử Phá" (Break / What-if Mode)**:
   - Trẻ hiểu sâu nhất khi thấy điều gì xảy ra nếu làm sai quy luật.
   - *Ví dụ Bài 24 (Giao hoán & Kết hợp)*: Đổi chỗ các số khi cộng thì tổng không đổi, nhưng nếu đổi thứ tự lắp các tầng tên lửa (đặt động cơ lên đỉnh, mũi tên lửa xuống đáy) thì sao? Hoặc áp dụng tính chất kết hợp vào phép trừ thì xe tải hết sạch nhiên liệu giữa đường ra sao?
   - *Ví dụ Hình học (Chu vi & Diện tích)*: Giữ nguyên 24m hàng rào (cùng Chu vi), nhưng kéo sân bóng thật hẹp ($11\text{m} \times 1\text{m}$) thì diện tích cỏ teo nhỏ và không đá bóng được như thế nào?

---

## 2. Cấu trúc 4 Trạm chuẩn của một bài học (Thời lượng 15–20 phút)

Mỗi bài học là một tệp `<ten-bai>/index.html` tự chứa hoàn toàn, chia làm **4 Trạm (Tabs/Steps)** rõ ràng:

- **Trạm 1 — 🔬 Bàn Thí Nghiệm Trực Quan (Interactive Sandbox)**:
  - Nơi con tự tay kéo thanh trượt, bấm ghép cặp, hoặc kéo thả các đối tượng trên màn hình Canvas/SVG.
  - Hiển thị song song: **Hình ảnh mô phỏng đời thực** (bên trái) và **Biểu thức Toán học Lớp 4 chạy theo thời gian thực** (bên phải).
- **Trạm 2 — 💥 Chế Độ "Thử Phá" (Break Mode / Phản biện thực tế)**:
  - Cho phép con thử nghiệm những giới hạn hoặc sai lầm phổ biến để tự rút ra kết luận *"Khi nào công thức áp dụng được, khi nào không?"*.
- **Trạm 3 — 🏆 Thử Thách Kỹ Sư Trưởng (3 Tình huống Ra quyết định)**:
  - 3 nhiệm vụ gắn với Bóng đá, Lego, Xe cộ, Tên lửa.
  - Không chỉ hỏi đáp số mà hỏi **"Chọn phương án nào tối ưu hơn? Vì sao?"**, có gợi ý từng bước và giải thích trực quan ngay khi chọn.
- **Trạm 4 — 🕵️ Nhiệm Vụ Đời Thật Cùng Bố (Offline Mission)**:
  - 1 hoạt động thực tế kéo dài 5–10 phút không dùng màn hình (đo phòng ngủ, kiểm tra hóa đơn, xếp gạch Lego thật, đếm bước chân sân bóng).
  - Có nút **"🖨️ In Phiếu Nhiệm Vụ A4"** được định dạng CSS `@media print` gọn gàng trên 1 trang giấy.

---

## 3. Ngôn ngữ Thiết kế: "Trang Giấy Kỹ Sư" (Kế thừa từ `bai-giang`)

- **Bảng màu chuẩn**:
  - Nền trang giấy ấm: `--bg-page: #F3EFE6`, nền thẻ: `--bg-card: #FAF7F0`.
  - Mực chính: `--bg-ink: #1D1B16`, mực phụ: `--bg-muted: #5A5548`, đường kẻ: `--bg-line: #DDD6C7`.
  - Màu nhấn chủ đạo: Cam khoai nướng / Tên lửa `--accent-orange: #D9531E`, Xanh sân cỏ `--accent-green: #1E7E48`, Xanh kỹ thuật `--accent-blue: #1D5B9B`, Vàng Lego `--accent-amber: #D98200`, Đỏ cảnh báo `--accent-red: #C9352B`.
- **Phông chữ & Hiển thị số**:
  - Văn bản dễ đọc, cỡ chữ tối thiểu `15px` cho nội dung, `18px–24px` cho công thức toán.
  - Mọi con số đo lường, phép tính dùng phông monospace (`JetBrains Mono`, `ui-monospace`) kèm định dạng phân tách hàng nghìn chuẩn Việt Nam (`1.000`, `25.000`).
- **Tương tác thân thiện**:
  - Nút bấm cao tối thiểu `44px` để dùng tốt trên cả máy tính lẫn iPad cảm ứng.
  - Không dùng thư viện ngoài cần tải mạng để đảm bảo mở trực tiếp từ file (`file://`) hay localhost đều chạy mượt 100%.

---

## 4. Checklist kiểm tra trước khi hoàn thành mỗi bài

1. [ ] Kiến thức có khớp chính xác với thuật ngữ SGK Toán 4 NXB Giáo dục Việt Nam không? (Ví dụ: dùng đúng ký hiệu $m^2, dm^2, cm^2$; dùng đúng thuật ngữ *Tính chất giao hoán*, *Tính chất kết hợp*).
2. [ ] Có ít nhất 1 mô phỏng hình họa động (SVG/Canvas) thay đổi tức thì khi con thao tác không?
3. [ ] Có chế độ "Thử Phá" giúp con phân biệt toán học trừu tượng và ràng buộc vật lý ngoài đời không?
4. [ ] File `.html` có chạy độc lập 100% khi nhấp đúp mở trên trình duyệt mà không báo lỗi JS không?

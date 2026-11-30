# 🚀 Trạm Kỹ Sư Nhí — Toán Ứng Dụng (thử nghiệm)

> **Đây là chương trình thử nghiệm**, làm ra để **bố mẹ giúp con học tập thử nghiệm tốt hơn** — cùng ngồi, cùng bấm, cùng nói về vì sao một phép tính đúng hoặc sai. Không phải sản phẩm thương mại, không thay sách giáo khoa, không chấm điểm chính thức, và không đảm bảo kết quả học tập. Nội dung bám Chương trình GDPT 2018 (Toán lớp 1 và lớp 4) nhưng là bài tập mô phỏng do gia đình tự dựng để thử cách học.

Dự án xây dựng các **mô phỏng tương tác Toán ứng dụng** cho học sinh lớp 4 (9–10 tuổi) và lớp 1 (6–7 tuổi), lấy cảm hứng từ kiến trúc và triết lý sư phạm của kho lưu trữ [`nclamvn/bai-giang` (Sáng Ăn Khoai)](https://github.com/nclamvn/bai-giang), được điều chỉnh theo **Sách giáo khoa Toán – NXB Giáo dục Việt Nam** và cá nhân hóa theo sở thích: **Bóng đá ⚽, Lego 🧱, Xe cộ 🚛, Tên lửa 🚀**.

Tên nhân vật và đồ chơi (One Piece, Mario, Lego, Pokémon…) chỉ là bối cảnh gia đình dùng khi học ở nhà. Đây không phải sản phẩm của các chủ sở hữu nhãn hiệu đó. Mô hình 3D trong bài học được dựng bằng hình học thủ tục, không đính kèm hình ảnh chính thức.

**Không đưa lên repo công khai:** file khóa API (`google.env`) và ảnh chụp trang sách / bài làm của bé (`toanlop1-ungdung/image-ky1/`). Hai phần đó chỉ giữ trên máy nhà.

---

## 🎯 Mục tiêu cốt lõi: Từ "Giải toán trên giấy" sang "Tư duy Toán ứng dụng"

| Cách học truyền thống | Cách học tại Trạm Kỹ Sư Nhí |
| :--- | :--- |
| Cho sẵn số, yêu cầu tính kết quả (`125 + 37 + 75 = ?`) | Đặt con vào vai **Kỹ sư Tên lửa / Kiến trúc sư Sân bóng / Điều phối Xe tải** phải giải quyết vấn đề thực tế. |
| Học thuộc lòng công thức Chu vi, Diện tích và hay nhầm lẫn | Thấy tận mắt **Chu vi** dùng để mua hàng rào/sơn đường biên (tính theo $\text{m}$), còn **Diện tích** dùng để mua thảm cỏ/đế gạch Lego (tính theo $\text{m}^2, \text{dm}^2$). |
| Chỉ biết làm theo mẫu đúng | Có chế độ **"Thử Phá" (Break Mode)**: thử lắp ngược tầng tên lửa, thử áp dụng tính chất kết hợp cho phép trừ, thử giữ nguyên chu vi nhưng ép dẹt hình chữ nhật để thấy hậu quả thực tế. |

---

## 📂 Cấu trúc thư mục

```text
toan-4-ung-dung/
├── index.html                        # Trang chủ "Trạm Kỹ Sư Nhí" (Mục lục bài học & Lộ trình)
├── BRIEF.md                          # Quy chuẩn thiết kế bài giảng (Học từ BRIEF.md của bai-giang)
├── PROMPT-MAU.md                     # Mẫu câu lệnh để Bố dùng AI tạo bài mới trong 2 phút
├── README.md                         # Hướng dẫn sử dụng & vận hành workflow
├── bai-24-giao-hoan-ket-hop/
│   └── index.html                    # Bài 24: Trạm Phóng Tên Lửa & Đội Xe Lego (Giao hoán & Kết hợp phép cộng)
└── hinh-hoc-san-bong-lego/
    └── index.html                    # Chuyên đề Hình học: Sân Bóng Đá & Bãi Đỗ Xe Lego (Chu vi, Diện tích HCN/HV & Chu vi Tam giác)
```

---

## 🖥️ Cách mở và sử dụng

Mỗi bài học là một **tệp `.html` tự chứa hoàn toàn (Single-file HTML)** — không cần cài đặt thư viện, không cần mạng Internet:

1. **Cách 1 (Nhanh nhất)**: Mở trực tiếp tệp [`index.html`](./index.html) bằng trình duyệt bất kỳ (Chrome, Safari, Edge) trên máy tính hoặc gửi tệp qua AirDrop/Zalo mở trên iPad của con.
2. **Cách 2 (Chạy máy chủ nội bộ giống `bai-giang`)**:
   ```bash
   cd ~/toan-4-ung-dung
   python3 -m http.server 8080
   ```
   Sau đó mở địa chỉ `http://localhost:8080` trên trình duyệt.

---

## 🔄 Workflow 4 Bước dành cho Bố (Mỗi tuần 1 bài mới)

1. **Bước 1 – Xem bài trên lớp của con**: Xem con đang học đến bài số mấy trong sách Toán 4 (ví dụ: Bài 25 *Tìm hai số khi biết tổng và hiệu*, Bài 27 *Hai đường thẳng vuông góc*...).
2. **Bước 2 – Chọn bối cảnh con thích**: Ghép bài toán vào 1 trong 4 thế giới: **Tên lửa vũ trụ 🚀**, **Sân bóng đá ⚽**, **Lắp ráp Lego 🧱**, hoặc **Đội xe vận tải/Đua xe 🚛**.
3. **Bước 3 – Giao việc cho AI theo `BRIEF.md`**: Mở tệp [`PROMPT-MAU.md`](./PROMPT-MAU.md), điền tên bài học và gửi cho AI. AI sẽ tự động đọc [`BRIEF.md`](./BRIEF.md), sinh thư mục bài mới và cập nhật vào [`index.html`](./index.html).
4. **Bước 4 – Hai bố con cùng trải nghiệm (15–20 phút)**:
   - Cho con tự kéo thanh trượt, bấm nút **"Thử phá"** trên màn hình (10 phút).
   - Thực hiện **"Nhiệm vụ Đời Thật"** ở cuối trang (5–10 phút: đo bàn học, xem hóa đơn, đếm gạch...).

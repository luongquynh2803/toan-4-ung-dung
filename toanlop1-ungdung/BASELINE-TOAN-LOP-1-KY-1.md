# BASELINE CHƯƠNG TRÌNH TOÁN LỚP 1 — TẬP 1 (HỌC KỲ 1)
> **Nguồn dữ liệu gốc**: Trích xuất toàn diện từ **68 file ảnh chụp thực tế** (`image-ky1/IMG20261116210919.jpg` $\rightarrow$ `IMG20261116211306.jpg`), tương ứng từ **Trang 4 đến Trang 71** của *Vở bài tập Toán 1 – Tập 1 (Bộ sách Kết nối tri thức với cuộc sống – NXB Giáo dục Việt Nam)*.
>
> **Mục đích tài liệu**:
> 1. Làm **Baseline chuẩn về kiến thức, ngữ cảnh minh họa, dạng bài tập và thuật ngữ SGK** cho toàn bộ chương trình Toán lớp 1 Học kỳ 1.
> 2. Ghi nhận **tiến độ thực tế, thói quen tư duy và các lỗi sai/nhầm lẫn thực tế của bé** qua nét bút chì và bút đỏ trên 68 trang sách.
> 3. Định hình **bản thiết kế chuyển hóa từ Sách bài tập 2D sang Модели 3D WebGL tương tác & Chế độ "Thử Phá 3D" (Break Mode)** theo kiến trúc của dự án Toán Ứng Dụng 3D.

---

## PHẦN 1: TỔNG QUAN CẤU TRÚC CHƯƠNG TRÌNH & BẢN ĐỒ 68 FILE ẢNH (TRANG 4 – 71)

Chương trình Toán Lớp 1 Tập 1 (Học kỳ 1) gồm **4 Chủ đề**, **16 Bài học** (chia thành **45 Tiết học**), trải dài từ **Trang 4 đến Trang 71**:

| Chủ đề | Bài học | Tên bài học trong sách | Số tiết | Trang sách | File ảnh tương ứng (`image-ky1/`) | Trạng thái làm bài của bé |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| **CHỦ ĐỀ 1: CÁC SỐ TỪ 0 ĐẾN 10** | **Bài 1** | Các số 0, 1, 2, 3, 4, 5 | 3 tiết | Trang 4 – 8 | `IMG...0919` $\rightarrow$ `IMG...0934` | **Đã làm** (Tr.4–5 đã chấm `✓` đỏ; Tr.6 còn bỏ trống Bài 2 & làm dở Bài 4) |
| | **Bài 2** | Các số 6, 7, 8, 9, 10 | 3 tiết | Trang 8 – 12 | `IMG...0934` $\rightarrow$ `IMG...0947` | **Đã làm** (Tr.8–9 đã chấm `✓` đỏ; Tr.9 bỏ trống Bài 4) |
| | **Bài 3** | Nhiều hơn, ít hơn, bằng nhau | 2 tiết | Trang 12 – 14 | `IMG...0947` $\rightarrow$ `IMG...0953` | **Đã làm bút chì** (Chưa chấm đỏ; sai Bài 2 Tr.12 & Bài 4 Tr.14) |
| | **Bài 4** | So sánh số (`>`, `<`, `=`) | 4 tiết | Trang 15 – 20 | `IMG...0955` $\rightarrow$ `IMG...1013` | **Đã làm bút chì/màu** (Đúng gần hết; bỏ trống 1 ý nhỏ Bài 1d Tr.19) |
| | **Bài 5** | Mấy và mấy (Tách – Gộp số) | 3 tiết | Trang 20 – 26 | `IMG...1013` $\rightarrow$ `IMG...1043` | **Đã làm bút chì** (Tr.24 sai 2 câu tách số; Tr.25 bỏ trống Bài 4 & 1 ý Bài 1) |
| | **Bài 6** | Luyện tập chung (Chủ đề 1) | 4 tiết | Trang 27 – 32 | `IMG...1045` $\rightarrow$ `IMG...1059` | **Đã làm bút chì/màu** (Rất tốt; chỉ nhầm nhẹ Bài 2b Tr.29 & Bài 4c Tr.32) |
| **CHỦ ĐỀ 2: LÀM QUEN VỚI MỘT SỐ HÌNH PHẲNG** | **Bài 7** | Hình vuông, hình tròn, hình tam giác, hình chữ nhật | 2 tiết | Trang 33 – 36 | `IMG...1100` $\rightarrow$ `IMG...1116` | **Đã làm bút chì/màu** (Đếm thừa 1 tam giác ở Bài 2 Tr.35) |
| | **Bài 8** | Thực hành lắp ghép, xếp hình | 1 tiết | Trang 36 – 37 | `IMG...1116` $\rightarrow$ `IMG...1118` | **Đã làm bút chì** (Lúng túng khi kẻ chia hình thang thành 3 tam giác ở Tr.36) |
| | **Bài 9** | Luyện tập chung (Chủ đề 2) | 1 tiết | Trang 37 – 38 | `IMG...1118` $\rightarrow$ `IMG...1121` | **Làm một phần** (Đã làm Bài 2b, Bài 4 Tr.38; bỏ trống Bài 1, 2a Tr.37 & Bài 3b que tính Tr.38) |
| **CHỦ ĐỀ 3: PHÉP CỘNG, PHÉP TRỪ TRONG PHẠM VI 10** | **Bài 10** | Phép cộng trong phạm vi 10 | 6 tiết | Trang 39 – 46 | `IMG...1124` $\rightarrow$ `IMG...1142` | **Đã làm hết 6 tiết** (Tr.40–44 đã chấm `✓` đỏ & sửa lỗi; Tr.45–46 đã làm chì, chưa chấm đỏ) |
| | **Bài 11** | Phép trừ trong phạm vi 10 | 6 tiết | Trang 47 – 55 | `IMG...1146` $\rightarrow$ `IMG...1209` | **Chưa làm (Trang trắng)** — *Điểm bắt đầu học tiếp theo của bé!* |
| | **Bài 12** | Bảng cộng, bảng trừ trong phạm vi 10 | 3 tiết | Trang 55 – 59 | `IMG...1209` $\rightarrow$ `IMG...1218` | **Chưa làm (Trang trắng)** |
| | **Bài 13** | Luyện tập chung (Chủ đề 3) | 3 tiết | Trang 60 – 63 | `IMG...1222` $\rightarrow$ `IMG...1230` | **Chưa làm (Trang trắng)** |
| **CHỦ ĐỀ 4: LÀM QUEN VỚI MỘT SỐ HÌNH KHỐI** | **Bài 14** | Khối lập phương, khối hộp chữ nhật | 2 tiết | Trang 64 – 67 | `IMG...1237` $\rightarrow$ `IMG...1251` | **Chưa làm (Trang trắng)** |
| | **Bài 15** | Vị trí, định hướng trong không gian | 2 tiết | Trang 67 – 70 | `IMG...1251` $\rightarrow$ `IMG...1304` | **Chưa làm (Trang trắng)** |
| | **Bài 16** | Luyện tập chung (Chủ đề 4) | 1 tiết | Trang 70 – 71 | `IMG...1304` $\rightarrow$ `IMG...1306` | **Chưa làm (Trang trắng)** |

---

## PHẦN 2: CHẨN ĐOÁN THỰC TẾ TỪ BÀI LÀM CỦA BÉ TRÊN 68 TRANG ẢNH

Việc phân tích trực tiếp nét bút chì, vết tẩy xóa và nét chấm bút đỏ trên 68 trang sách mang lại những dữ liệu sư phạm vô giá để cá nhân hóa chương trình Toán 3D cho bé:

### 2.1. Điểm mạnh nổi bật trong tư duy của bé
1. **Tư duy ghi chú trực quan (Visual Scaffolding) cực kỳ khoa học**:
   - Khi đếm số hạt trên vòng (Trang 18), bé chủ động viết số `10, 4, 7` vào chính giữa mỗi chiếc vòng trước khi tô màu.
   - Khi gộp chấm xúc xắc (Trang 22) hay gộp bút chì (Trang 23), bé tự viết số nhỏ dưới từng mặt xúc xắc (`2` và `4`, `5` và `5`...) để không bị quên.
   - Khi so sánh số sách trên 4 ngăn tủ (Trang 31) hay số trứng trên khay (Trang 10), bé ghi rõ số lượng từng ngăn ra lề phải (`6, 9, 3, 7`) rồi mới chọn ngăn nhiều nhất.
   - Khi tìm quy luật dãy hình tuần hoàn (Trang 36), bé biết đánh số chu kỳ `1, 2, 3, 4` – `1, 2, 3, 4` lên đầu từng hình để tìm hình ở dấu `?`.
   - Khi tính dãy cộng 3 số như `3 + 2 + 3` (Trang 46), bé biết ghi tổng trung gian `5` nhỏ ở dưới hai số đầu rồi mới cộng tiếp với `3` ra `8`.
2. **Nắm vững thứ tự số, so sánh số và các cặp số có tổng bằng 10**:
   - Các bài điền dãy số trên đoàn tàu, chú sâu, bong bóng cá (Trang 5, 7, 9, 28) và tách số 10 thành `5-5, 9-1, 8-2, 7-3, 6-4` (Trang 26), cộng tạo 10 (Trang 42) bé làm chính xác 100%.

### 2.2. Năm (05) "Điểm nghẽn" thực tế của bé cần giải quyết bằng Mô phỏng 3D & Chế độ "Thử Phá 3D"

| STT | Điểm nghẽn thực tế phát hiện từ ảnh sách | Bằng chứng cụ thể trên trang sách của bé | Giải pháp thiết kế trong Toán Ứng Dụng 3D Lớp 1 |
| :-: | :--- | :--- | :--- |
| **1** | **Nhầm lẫn thao tác Cộng (`+`) và Trừ (`-`) / Tìm thành phần chưa biết (`a + [ ] = c`)** | - **Trang 41 (Bài 4)**: Khi gặp `2 + [ ] = 3`, `1 + [ ] = 5`, ban đầu bé lấy luôn `2 + 3 = 5`, `1 + 5 = 6` (vết chì mờ trước khi tẩy sửa).<br>- **Trang 43 (Bài 3)** & **Trang 45 (Bài 1a)**: Trong bảng cộng có dấu `+`, bé lại lấy hai số trừ cho nhau (`4 + 0 = 3`, `7 + 1 = 6`, `8 + 1 = 7`) khiến giáo viên phải khoanh đỏ dấu `+`. | - Trong 3D, biểu diễn `a + [ ] = c` bằng **Khay Kho Báu / Gara có `c` chỗ đỗ**: Đã có `a` chiếc xe đỗ sẵn, bé nhìn thấy tận mắt **mấy ô đỗ còn trống** cần chạy xe vào để lấp đầy!<br>- Chế độ **Thử Phá**: Nếu gặp `2 + [ ] = 6` mà bé nạp thêm `2 + 6 = 8` xe thì gara 6 chỗ bị tràn, 2 chiếc xe bị bật văng ra ngoài! |
| **2** | **Bẫy Số `0` (Đếm nhầm vật chứa rỗng & Quy tắc `a + 0 = a`, `a - 0 = a`, `a - a = 0`)** | - **Trang 44 (Bài 4b)**: Dây trên có 10 cái kẹp trống (0 khăn), dây dưới có 10 cái khăn. Bé đếm 10 cái kẹp nên viết `10 + 10 = 10` trước khi tẩy sửa thành `0 + 10 = 10`.<br>- **Trang 45 (Bài 3)**: Bị phép tính sai `2 + 0 = 0` của Rô-bốt đánh lừa nên tẩy đáp án đúng `C (3 câu sai)` đổi sang `B (2 câu sai)`. | - Thiết kế mô phỏng 3D phân biệt rõ **"Khay rỗng / Móc treo trống (`0` vật)"** với **"Vật thật trên khay"**.<br>- Chế độ **Thử Phá Số 0**: Bấm cộng `+ 0` đùi thịt hoặc trừ `- 0` xe đua $\rightarrow$ số lượng vật 3D trên sân khấu **giữ nguyên không đổi**, phá tan ngộ nhận `2 + 0 = 0`! |
| **3** | **Tách – Gộp số từ nhóm vật hỗn hợp nhiều thuộc tính** | - **Trang 24 (Bài 2 & 3)**: Tách 5 cái nơ (2 và 3) nhưng chép nhầm mẫu bên cạnh thành `4 và 2`; sơ đồ `6 gồm 5 và 1` nhưng vẽ 2 thùng hàng.<br>- **Trang 32 (Bài 4c)** & **Trang 45 (Bài 4b)**: Nhầm khi phân nhóm vật theo trạng thái (thú ngủ/thức; 5 quả rụng dưới đất + 3 quả trên cây nhưng lại ghi `6 + 2 = 8`). | - Cho bé **bấm trực tiếp hoặc kéo thanh chắn Laser 3D** chia tách các vật thể 3D theo đúng thuộc tính (màu sắc, kích thước to/nhỏ, trên cây/dưới đất, đang thức/đang ngủ) để 2 nhóm bay sang 2 bệ cân 3D đối chiếu tức thì với sơ đồ tách – gộp. |
| **4** | **Tư duy Hình học: Phân biệt hình gây nhiễu & Chia cắt / Lắp ghép hình (Tangram & Que tính)** | - **Trang 34 (Bài 3a)**: Tô màu nhạt cả hình bình hành và hình thang khi tìm hình chữ nhật.<br>- **Trang 35 (Bài 2)**: Đếm cả ống khói hình thang thành hình tam giác (ghi `6` thay vì `5`).<br>- **Trang 36 (Bài 8 - Bài 1b, 1c)**: Lúng túng khi kẻ chia hình thang làm 3 tam giác.<br>- **Trang 38 (Bài 3b)**: Bỏ trống bài toán rút 2 que tính từ lưới $2\times 2$ (5 hình vuông) để còn 2 hình vuông. | - Dựng **Bàn Lắp Ghép Tangram & Que Tính 3D**: Bé có thể xoay, lật 3 khối tam giác 3D lắp khít vào khuôn hình thang/ngôi nhà, hoặc bấm **rút từng que tính 3D** khỏi lưới $2\times 2$ và thấy các ô vuông sáng đèn/tắt đèn theo thời gian thực!<br>- Chế độ **Thử Phá Hình Học**: Lắp hình bình hành/hình thang vào khung cửa hình chữ nhật $\rightarrow$ bị hở góc nghiêng, gió lùa qua! |
| **5** | **Viết ngược chữ số theo chiều ngang (Mirror Writing: số `5`, `6`, `3`, `2`, chữ `S`)** | - Bé viết ngược số `5` ở Trang 23, 39, 42 (bị phê đỏ *"Số ngược!"*), viết ngược số `6` ở Trang 8, 10, viết ngược số `3` ở Trang 25, số `2` ở Trang 28, chữ `S` ở Trang 19. | - Trên giao diện 3D, hiển thị chữ số cỡ lớn kèm **mũi tên hướng nét vẽ phát sáng (Animated Stroke Guide)** cho các số `2, 3, 5, 6` để mắt bé quen phản xạ chiều quay đúng của bụng số `5`, `6`, `3`, `2`. |

---

## PHẦN 3: NỘI DUNG CHI TIẾT TOÀN BỘ 68 TRANG SÁCH (BASELINE THEO TỪNG CHỦ ĐỀ & BÀI HỌC)

### CHỦ ĐỀ 1: CÁC SỐ TỪ 0 ĐẾN 10 (Trang 4 – Trang 32 | Bài 1 – Bài 6)

#### Bài 1: Các số 0, 1, 2, 3, 4, 5 (3 Tiết — Trang 4 đến Trang 8)
- **Trang 4 (`IMG20261116210919.jpg`) — Tiết 1 (Bài 1, 2)**:
  - *Bài 1 (Viết số)*: Luyện viết các số `0, 1, 2, 3, 4, 5` trên lưới ô ly.
  - *Bài 2 (Số?)*: Đếm số con vật trong 4 thẻ tranh: 3 con mèo (`3`), 5 con gà trống (`5`), 2 con cá (`2`), 1 con chim (`1`).
  - *Trạng thái*: Bé đã làm xong bằng bút chì, đúng 100%, đã có 4 dấu `✓` đỏ.
- **Trang 5 (`IMG20261116210924.jpg`) — Tiết 1 (Bài 3, 4) & Tiết 2 (Bài 1)**:
  - *Bài 3 (Nối theo mẫu)*: 4 khay trứng có `2, 3, 4, 0` quả trứng nối với thẻ số `0, 2, 3, 4`.
  - *Bài 4 (Số?)*: Đoàn tàu 6 toa ghi dãy số tăng dần: `0 - 1 - 2 - [3] - 4 - [5]`.
  - *Tiết 2 – Bài 1 (Số?)*: Đếm số bông hoa cúc trong 6 lọ hoa: `1, 5, 2, 4, 0, 3` (lọ không có hoa nào tương ứng số `0`).
  - *Trạng thái*: Bé làm đúng 100%, đã có đầy đủ dấu `✓` đỏ.
- **Trang 6 (`IMG20261116210928.jpg`) — Tiết 2 (Bài 2, 3, 4)**:
  - *Bài 2*: Tô màu đỏ vào 2 hạt cườm và màu vàng vào 3 hạt cườm trên vòng tay 5 hạt (*Bé còn bỏ trống chưa tô*).
  - *Bài 3*: Trắc nghiệm 4 bức tranh đáy biển A, B, C, D (có bạch tuộc và sao biển) — tìm hình có 4 con sao biển (*Bé khoanh `C` – Đúng*).
  - *Bài 4 (Số?)*: Đếm từ 16 chiếc tất ghi số từ 0 đến 5 xem có bao nhiêu **đôi tất** ghi số 3 (có 4 chiếc tất số 3 = `2` đôi tất). (*Bé mới khoanh 1 đôi bằng bút chì, chưa điền số vào ô trống*).
- **Trang 7 (`IMG20261116210930.jpg`) — Tiết 3 (Bài 1, 2, 3)**:
  - *Bài 1*: Đếm rau củ (2 súp lơ, 5 cà rốt, 3 su hào, 1 bắp cải, 4 củ cải trắng, 2 bắp ngô) và khoanh vào số tương ứng (*Bé làm đúng 5/5*).
  - *Bài 2*: Vẽ thêm bánh quy vào khay cho đủ 5 chiếc (đã có 3 bánh vuông -> vẽ thêm 2) và đủ 4 chiếc (đã có 1 bánh tròn -> vẽ thêm 3) (*Bé vẽ đúng cả 2*).
  - *Bài 3 (Số?)*: Điền dãy số trên bong bóng nước của cua (`0, 1, [2], [3], 4, [5]`) và cá vàng (`5, [4], [3], 2, 1`) (*Bé điền đúng 100%*).
- **Trang 8 (`IMG20261116210934.jpg`) — Tiết 3 (Bài 4) & Bài 2 Tiết 1 (Bài 1, 2)**:
  - *Bài 4 (Đ, S?)*: Quan sát tranh phòng ăn (4 bức tranh, 1 cái bàn & 4 cái ghế, 2 con mèo dưới gầm bàn, 3 cây nến trên bàn) và xét đúng/sai: `a) 4 bức tranh [Đ]`, `b) 5 cái bàn [S]`, `c) 1 con mèo [S]` (*Bé điền ký hiệu giống chữ O/số 0 thay vì S*), `d) 3 cây nến [Đ]`.

#### Bài 2: Các số 6, 7, 8, 9, 10 (3 Tiết — Trang 8 đến Trang 12)
- **Trang 8 (`IMG20261116210934.jpg`) — Tiết 1 (Bài 1, 2)**:
  - *Bài 1*: Luyện viết các số `6, 7, 8, 9, 10`.
  - *Bài 2 (Số?)*: Đếm số quả trong 4 vật chứa: Rổ `6` quả táo, túi `9` quả lê, xe siêu thị `8` quả dưa hấu, khay `10` quả đào (*Bé đếm đúng cả 4, được chấm `✓` đỏ, nhưng số `6` ở rổ táo bị viết ngược bụng nên có gạch đỏ nhắc ở dưới*).
- **Trang 9 (`IMG20261116210936.jpg`) — Tiết 1 (Bài 3, 4) & Tiết 2 (Bài 1, 2)**:
  - *Bài 3*: Tô màu chùm cà chua có 7 quả trong 3 chùm (8 quả, 9 quả, 7 quả) (*Bé tô nhầm sang chùm 8 quả và 9 quả, đã được bút đỏ chấm `S` và ghi rõ số `8, 9, 7` dưới từng chùm*).
  - *Bài 4 (Số?)*: Đàn kiến vác hạt gạo ghi dãy số `6 -> 7 -> [8] -> [9] -> 10` (*Bé bỏ trống*).
  - *Tiết 2 – Bài 1 (Số?)*: Đếm số hoa trên 6 cành đào (`8, 10, 7, 5, 9, 6`) (*Bé làm đúng 100%*).
  - *Tiết 2 – Bài 2 (Số?)*: Điền số còn thiếu trên thân chú sâu 11 đốt từ `0` đến `10` (`4, 6, 7`) (*Bé làm đúng 100%*).
- **Trang 10 (`IMG20261116210940.jpg`) — Tiết 2 (Bài 3, 4) & Tiết 3 (Bài 1)**:
  - *Bài 3*: Chọn khay có 6 quả trứng trong 4 khay A (4 quả), B (0 quả - khay rỗng 6 lỗ), C (8 quả), D (6 quả) (*Bé ghi chú số lượng từng khay và khoanh `D` – Đúng*).
  - *Bài 4 (Số?)*: Đếm sinh vật biển trong tranh tổng hợp: `7` con tôm, `8` con cá ngựa, `10` con sò, `6` con cua (*Bé đếm đúng hết, nhưng số `6` vẫn viết ngược chiều*).
  - *Tiết 3 – Bài 1*: Đếm phương tiện giao thông (7 xe máy, 10 xe đạp) và khoanh số (*Đúng*).
- **Trang 11 (`IMG20261116210942.jpg`) — Tiết 3 (Bài 1 tiếp, Bài 2, 3)**:
  - *Bài 1 (tiếp)*: Đếm 8 xe nôi, 4 ô tô, 9 xe trượt scooter, 6 xe ba bánh (*Bé khoanh đúng 4/4*).
  - *Bài 2*: Vẽ thêm đốm đen lên cánh bọ rùa cho đủ 6 đốm (đã có 4 -> vẽ thêm 2) và 10 đốm (đã có 6 -> vẽ thêm 4) (*Bé vẽ đúng cả 2*).
  - *Bài 3*: Chọn chùm bóng bay có 7 quả trong 4 chùm A (3), B (7), C (6), D (8) (*Bé khoanh `B` – Đúng*).
- **Trang 12 (`IMG20261116210947.jpg`) — Tiết 3 (Bài 4)**:
  - *Bài 4 (Đ, S?)*: Quan sát tranh tòa nhà 5 tầng (9 ô cửa sổ, 9 cái áo đang phơi, 4 người đi dạo): `a) Nhà 6 tầng [S]`, `b) 8 cửa sổ [S]`, `c) 9 cái áo [Đ]`, `d) 4 người [Đ]` (*Bé làm đúng a, b, c; câu d điền nhầm `S`*).

#### Bài 3: Nhiều hơn, ít hơn, bằng nhau (2 Tiết — Trang 12 đến Trang 14)
- **Trang 12 (`IMG20261116210947.jpg`) — Tiết 1 (Bài 1, 2)**:
  - *Bài 1 (Đ, S?)*: So sánh 3 con mèo và 4 cuộn len (`Số mèo ít hơn số cuộn len [Đ]`) (*Bé làm đúng cả 3 ý*).
  - *Bài 2*: Chọn hình có số cốc nhiều hơn số đĩa trong 4 hình A (4 cốc, 2 đĩa), B (3 cốc, 3 đĩa), C (2 cốc, 4 đĩa), D (3 cốc, 4 đĩa) (*Bé khoanh cả A, C, D — bị nhầm chiều so sánh ở C và D*).
- **Trang 13 (`IMG20261116210949.jpg`) — Tiết 1 (Bài 3, 4) & Tiết 2 (Bài 1)**:
  - *Bài 3*: Vẽ thêm hoa tương ứng 1–1 với bình để: `a) Số hoa bằng số bình` (5 bình, có 3 hoa -> vẽ thêm 2 hoa) và `b) Số hoa nhiều hơn số bình` (8 bình, có 4 hoa -> bé vẽ thêm 5 hoa thành 9 hoa) (*Đúng cả 2*).
  - *Bài 4*: So sánh đồ dùng học tập trên bàn (5 sách, 2 bút chì, 1 cục tẩy, 6 bút sáp màu) (*Bé khoanh `D. Số cục tẩy ít hơn số bút sáp màu` – Đúng*).
  - *Tiết 2 – Bài 1*: So sánh số trứng trong giỏ (8 quả) và ngoài giỏ (2 quả) (*Bé khoanh `A` – Đúng*).
- **Trang 14 (`IMG20261116210953.jpg`) — Tiết 2 (Bài 2, 3, 4)**:
  - *Bài 2*: Dựa trên vạch nối 1–1, vẽ thêm chuối để nhiều hơn 4 quả lê, vẽ thêm áo để bằng 7 chiếc quần (*Bé vẽ đúng cả 2*).
  - *Bài 3 (Đ, S?)*: So sánh quần (3), áo (4), khăn (3), tất (4) trên dây phơi (*Bé điền `Đ, Đ, S, S` – Đúng 4/4*).
  - *Bài 4*: So sánh 3 luống rau trong vườn: 4 bắp cải, 6 cà rốt, 5 súp lơ (*Bé khoanh nhầm `A. Số bắp cải bằng số cà rốt`, đáp án đúng là `B. Số cà rốt nhiều hơn số súp lơ`*).

#### Bài 4: So sánh số: `>`, `<`, `=` (4 Tiết — Trang 15 đến Trang 20)
- **Trang 15 (`IMG20261116210955.jpg`) — Tiết 1 (Bài 1, 2)**:
  - *Bài 1*: Tập viết dấu `>`.
  - *Bài 2*: Đếm hai nhóm con vật và lập biểu thức với dấu `>`: `2 > 1` (mèo), `10 > 9` (cá ngựa & ong), `8 > 5` (sao biển & cá) (*Bé làm đúng 100%*).
- **Trang 16 (`IMG20261116211001.jpg`) — Tiết 1 (Bài 3, 4) & Tiết 2 (Bài 1)**:
  - *Bài 3*: Chọn số điền vào toa tàu `1 > [0]` và `[6] > 4` (*Bé tự sửa chì và khoanh đúng cả 2*).
  - *Bài 4*: Mê cung tìm đồ chơi cho chó con khi đi theo các số lớn hơn 5 (`6 -> 10` đến chiếc tàu thủy) (*Bé khoanh đúng tàu thủy*).
  - *Tiết 2 – Bài 1*: Tập viết dấu `<`.
- **Trang 17 (`IMG20261116211003.jpg`) — Tiết 2 (Bài 2, 3)**:
  - *Bài 2*: Đếm hai nhóm quả/bánh và lập biểu thức với dấu `<`: `5 < 7` (táo & lê), `4 < 10` (cà chua), `8 < 9` (sô-cô-la) (*Đúng 100%*).
  - *Bài 3*: Chọn số điền vào toa tàu `[4] < 5` và `[0] < 1` (*Đúng 100%*).
- **Trang 18 (`IMG20261116211006.jpg`) — Tiết 2 (Bài 4) & Tiết 3 (Bài 1, 2)**:
  - *Bài 4*: Mê cung khỉ leo dây tìm thức ăn theo các số bé hơn 5 (`3 -> 0` đến nải chuối – Đáp án `D`) (*Bé khoanh đúng*).
  - *Tiết 3 – Bài 1*: Tập viết dấu `=`.
  - *Tiết 3 – Bài 2*: Tô màu giống nhau cho các cặp vòng có số hạt bằng nhau (`10, 4, 7` hạt) (*Bé ghi số hạt vào giữa từng vòng và tô màu đúng 100%*).
- **Trang 19 (`IMG20261116211008.jpg`) — Tiết 3 (Bài 3, 4) & Tiết 4 (Bài 1, 2)**:
  - *Bài 3*: Đếm trên cây có 5 con sóc và 5 con chim -> Khoanh `B. Số sóc bằng số chim` (*Đúng*).
  - *Bài 4 (`>, <, =`?)*: `0 < 3`, `8 > 6`, `5 = 5`, `9 < 10`, `7 > 2`, `0 < 1` (*Bé điền đúng 6/6*).
  - *Tiết 4 – Bài 1 (Đ, S?)*: `a) 2 < 0 [S]` (bé viết chữ S ngược), `b) 10 > 8 [Đ]`, `c) 9 = 6 [S]`, `d) 3 < 7 [ ]` (*bỏ trống câu d*).
  - *Tiết 4 – Bài 2*: Tô màu đỏ vào lọ nhiều hoa nhất (7 bông) và màu vàng vào lọ ít hoa nhất (2 bông) trong 4 lọ (`2, 3, 5, 7`) (*Bé tô đúng*).
- **Trang 20 (`IMG20261116211013.jpg`) — Tiết 4 (Bài 3, 4)**:
  - *Bài 3 (Số?)*: Điền số vào xe bí ngô: `a) 2 = [2]`, `b) 1 > [0]`, `c) 9 < [10]` (*Đúng 100%*).
  - *Bài 4*: Nối các thẻ số lớn hơn 5 (`6, 10, 7`) vào ô trống `[ ] > 5` (*Đúng 100%*).

#### Bài 5: Mấy và mấy — Cấu tạo số / Tách – Gộp số (3 Tiết — Trang 20 đến Trang 26)
- **Trang 20 & 21 (`IMG20261116211013.jpg` & `IMG20261116211016.jpg`) — Tiết 1 (Bài 1)**:
  - *Mô hình gộp hai nhóm*:
    - Mẫu (Trang 20): `1 con cua và 3 con cua được 4 con cua`.
    - Câu a (Trang 21): `2 quả táo và 2 quả táo được 4 quả táo`.
    - Câu b (Trang 21): `4 con thỏ và 3 con thỏ được 7 con thỏ`.
    - Câu c (Trang 21): `2 cây bắp cải và 6 cây bắp cải được 8 cây bắp cải`.
  - *Trạng thái*: Bé điền đúng 100%.
- **Trang 22 (`IMG20261116211026.jpg`) — Tiết 1 (Bài 2, 3)**:
  - *Bài 2 (Số?)*: Đếm gộp chấm trên 2 hạt xúc xắc (`4 và 1 -> 5`, `2 và 4 -> 6`, `5 và 5 -> 10`, `3 và 1 -> 4`, `6 và 3 -> 9`) (*Bé tự ghi số phụ dưới từng xúc xắc và làm đúng 100%*).
  - *Bài 3 (Số?)*: Chuyển từ hình vẽ (2 và 7 bánh mì; 6 và 1 bánh sừng bò; 4 và 3 con cua) sang **sơ đồ gộp 3 vòng tròn** (`6, 1 -> 7` và `4, 3 -> 7`) (*Đúng 100%*).
- **Trang 23 (`IMG20261116211028.jpg`) — Tiết 1 (Bài 4) & Tiết 2 (Bài 1)**:
  - *Bài 4*: Nối nhóm bút chì (`3 và 7 -> 10`, `2 và 6 -> 8`, `4 và 5 -> 9`) với câu mô tả tương ứng (*Đúng 100%*).
  - *Tiết 2 – Bài 1 (Số?)*: Cùng một đàn **7 con thỏ**, tách thành 2 nhóm theo 3 tiêu chí:
    - `a) Kích thước`: `3` con thỏ to và `4` con thỏ bé.
    - `b) Màu lông`: `2` con thỏ đen và `5` con thỏ trắng (*Bé viết số 5 ngược chiều*).
    - `c) Hoạt động`: `1` con thỏ đang ngủ và `6` con thỏ đang ăn cà rốt.
- **Trang 24 (`IMG20261116211036.jpg`) — Tiết 2 (Bài 2, 3)**:
  - *Bài 2 (Số?)*: Nhìn đường nét đứt tách nhóm vật để điền sơ đồ tách:
    - 6 ngôi sao gồm `4` và `2` (mẫu).
    - 5 cái nơ gồm `2` và `3` (*Bé điền tổng là `5` nhưng hai nhánh lại chép nhầm `4` và `2` của câu mẫu -> **Sai***).
    - 7 cái kẹo gồm `6` và `1` (*Đúng*).
    - 6 quả táo gồm `3` và `3` (*Đúng*).
  - *Bài 3*: Vẽ thêm thùng hàng lên xe tải thứ hai theo sơ đồ tách số `6` (`1 và 5`, `2 và 4`, `3 và 3`, `5 và 1`) (*Hàng cuối `6 gồm 5 và 1` bé vẽ nhầm thành 2 thùng hàng -> **Sai***).
- **Trang 25 (`IMG20261116211038.jpg`) — Tiết 2 (Bài 4) & Tiết 3 (Bài 1)**:
  - *Bài 4*: Tách 5 que tính thành 2 nhóm trên 4 sơ đồ bông hoa (`1-4, 4-1, 2-3, 3-2`) (*Bé bỏ trống chưa làm*).
  - *Tiết 3 – Bài 1*: Gộp 2 nhóm xe ô tô vào sơ đồ 3 ô vuông (`2 và 1 -> 3`, `4 và 4 -> 8`, `3 và 1 -> 4`, `5 và 3 -> 8`) (*Bé làm đúng 2 câu bên phải, viết ngược số 3, và bỏ trống câu `3 và 1` bên trái*).
- **Trang 26 (`IMG20261116211043.jpg`) — Tiết 3 (Bài 2, 3, 4)**:
  - *Bài 2*: Gộp 2 rổ nấm (`3 và 7 được 10`), 2 cành lựu (`2 và 6 được 8`) (*Đúng 100%*).
  - *Bài 3*: Tách đoàn 9 xe ô tô theo màu đen/trắng (`9 gồm 3 và 6`; `9 gồm 5 và 4`) (*Đúng 100%*).
  - *Bài 4*: Tách 10 cái bút thành 2 nhóm trên 5 sơ đồ ngôi sao (`5-5, 9-1, 8-2, 7-3, 6-4`) (*Bé làm đúng tuyệt đối cả 5 ngôi sao*).

#### Bài 6: Luyện tập chung Chủ đề 1 (4 Tiết — Trang 27 đến Trang 32)
- **Trang 27 (`IMG20261116211045.jpg`) — Tiết 1 (Bài 1, 2)**:
  - *Bài 1*: Trò chơi thị giác tìm và tô màu các chữ số ẩn trong tranh phong cảnh đồng quê (`1, 2, 3, 4, 5, 6, 7, 8`) (*Bé tìm và tô được `1, 2, 3, 4, 5, 7`, còn sót số `6` ở bông súng và số `8` ở tảng đá*).
  - *Bài 2*: Đếm vịt trong 4 hồ nước (`3, 1, 6, 5`) và nối với chú vịt mang số tương ứng (*Đúng 100%*).
- **Trang 28 (`IMG20261116211048.jpg`) — Tiết 1 (Bài 3, 4) & Tiết 2 (Bài 1)**:
  - *Bài 3*: Chọn cây chanh có 7 quả trong 4 cây A (8), B (6), C (7), D (9) (*Bé khoanh `C` – Đúng*).
  - *Bài 4*: Đếm trong tranh sân vườn: `7` con gà, `5` đám mây, `8` con ong, `2` cây dừa (*Đếm đúng hết, số `2` viết ngược chiều*).
  - *Tiết 2 – Bài 1*: Điền số liên tiếp còn thiếu trên thân 4 chú sâu: `2-[3]-4`, `0-1-[2]`, `[8]-9-10`, `5-[6]-7` (*Đúng 100%*).
- **Trang 29 (`IMG20261116211050.jpg`) — Tiết 2 (Bài 2, 3, 4a)**:
  - *Bài 2 (Đ, S?)*: Đếm đồ vật trên kệ gỗ 3 tầng: `a) 10 quyển sách [Đ]`, `b) 7 cái thìa [Đ]` (*bé điền `S` vì 7 cái thìa trắng nằm ngang trên miệng cốc rất khó nhìn*), `c) 3 con lật đật [Đ]`, `d) 2 con lợn đất [S - chỉ có 1 con]`.
  - *Bài 3*: Nối các chấm từ `1` đến `10` hoàn thiện bức tranh tàu thủy (*Bé nối chuẩn và tô màu đẹp*).
  - *Bài 4a*: Tô màu hộp có nhiều bánh donut nhất trong 4 hộp (`7, 9, 4, 5`) (*Bé tô hộp 9 bánh – Đúng*).
- **Trang 30 (`IMG20261116211054.jpg`) — Tiết 2 (Bài 4b) & Tiết 3 (Bài 1, 2, 3)**:
  - *Bài 4b*: Tô màu hộp có ít kẹo nhất trong 4 hộp (`6, 3, 2, 10`) (*Bé tô hộp 2 kẹo – Đúng*).
  - *Tiết 3 – Bài 1 (`>, <, =`?)*: `2 = 2`, `10 > 8`, `6 < 7`, `1 < 2`, `8 = 8`, `5 > 0` (*Đúng 6/6*).
  - *Tiết 3 – Bài 2*: So sánh 8 cái thìa và 5 cái dĩa (*Bé ghi số `8` và `5` rồi khoanh `A. Số thìa nhiều hơn số dĩa` – Đúng*).
  - *Tiết 3 – Bài 3*: **Bài toán thực tế Mai & Rô-bốt**: Mai làm 10 chiếc bánh quy hình số từ `0` đến `9`, cho Rô-bốt 2 chiếc, trên khay còn `0, 1, 2, 3, 4, 5, 7, 8`. Hỏi Mai cho Rô-bốt bánh số mấy? (*Bé viết bù số `6` và `9` lên khay rồi điền `6` và `9` – Tư duy cực tốt!*).
- **Trang 31 (`IMG20261116211056.jpg`) — Tiết 3 (Bài 4) & Tiết 4 (Bài 1, 2)**:
  - *Bài 4*: Đếm số thỏ chơi trốn tìm (1 con đang tìm, 1 con ló đầu sau cây, 2 đôi tai nhô sau bụi cỏ = `4` con thỏ) (*Bé khoanh `D. 4 con thỏ` – Đúng*).
  - *Tiết 4 – Bài 1*: Tô màu sách ở ngăn tủ có nhiều sách nhất trong 4 ngăn (`6, 9, 3, 7`) (*Bé ghi số bên lề cả 4 ngăn và tô ngăn 9 quyển – Đúng*).
  - *Tiết 4 – Bài 2*: Có 6 con khỉ và nải chuối 5 quả. Mỗi con khỉ ăn 1 quả thì có đủ không? (*Bé khoanh `B. Không có đủ` – Đúng*).
- **Trang 32 (`IMG20261116211059.jpg`) — Tiết 4 (Bài 3, 4)**:
  - *Bài 3*: Điền sơ đồ gộp 2 rổ táo (`4 và 4 -> 8`) và 2 khay bánh (`2 và 6 -> 8`) (*Đúng 100%*).
  - *Bài 4*: Phân loại cùng một nhóm **8 con vật (chó & mèo)** theo 4 tiêu chí:
    - `a) Loài`: `4` con chó và `4` con mèo (*Đúng*).
    - `b) Màu sắc`: `3` con màu trắng và `5` con màu đen (*Đúng*).
    - `c) Thức/Ngủ`: `2` con đang ngủ và `6` con đang thức (*Bé nhìn sót 1 con đang nhắm mắt nên điền `1` và `7`*).
    - `d) Kích thước`: `1` con to và `7` con nhỏ (*Đúng*).

---

### CHỦ ĐỀ 2: LÀM QUEN VỚI MỘT SỐ HÌNH PHẲNG (Trang 33 – Trang 38 | Bài 7 – Bài 9)

#### Bài 7: Hình vuông, hình tròn, hình tam giác, hình chữ nhật (2 Tiết — Trang 33 đến Trang 36)
- **Trang 33 (`IMG20261116211100.jpg`) — Tiết 1 (Bài 1, 2)**:
  - *Bài 1*: Nối đồ vật thực tế (Cửa sổ, Biển báo giao thông, Ti vi, Đĩa sứ) với 4 hình phẳng (Vuông, Tam giác, Chữ nhật, Tròn) (*Đúng 100%*).
  - *Bài 2*: Tô màu chiếc xe/tàu hỏa ghép từ các hình phẳng: màu nâu cho 4 hình tròn (bánh xe), màu vàng cho 10 hình vuông (cửa sổ), màu đỏ cho 2 hình tam giác (*Đúng 100%*).
- **Trang 34 (`IMG20261116211104.jpg`) — Tiết 1 (Bài 3, 4)**:
  - *Bài 3*: Nhận diện và tô màu đúng hình phẳng giữa các hình gây nhiễu:
    - `a) Hình chữ nhật` (có hình bình hành và hình thang gây nhiễu — *bé lỡ tô xanh nhạt vào cả hình bình hành và hình thang, tô đậm 2 hình chữ nhật*).
    - `b) Hình vuông` (bao gồm cả hình vuông xoay nghiêng $45^\circ$, bỏ qua hình thoi và hình chữ nhật — *bé làm đúng!*).
    - `c) Hình tròn` (bỏ qua hình bầu dục/elip — *bé làm đúng!*).
    - `d) Hình tam giác` (*bé làm đúng!*).
  - *Bài 4*: Đếm và so sánh 7 hình vuông với 8 hình tròn (*Bé khoanh `C. Số hình vuông ít hơn số hình tròn` – Đúng*).
- **Trang 35 (`IMG20261116211106.jpg`) — Tiết 2 (Bài 1, 2, 3)**:
  - *Bài 1*: Khoanh vào đồ vật **không có dạng** hình chữ nhật trong 4 vật: Tranh treo tường, Khay gỗ, Đĩa tròn, Điện thoại (*Bé khoanh `C. Đĩa tròn` – Đúng*).
  - *Bài 2 (Số?)*: Đếm hình phẳng trong bức tranh ghép (ngôi nhà, mặt trời và 4 người): `5` hình vuông (gồm cả thân nhà lớn + 3 cửa sổ + 1 cửa chính), `5` hình tam giác (mái nhà + 4 thân người; ống khói là hình thang vuông), `5` hình tròn (mặt trời + 4 đầu người) (*Bé điền `5` vuông, `6` tam giác — đếm nhầm ống khói, `5` tròn*).
  - *Bài 3 (Số?)*: Hình ghép bằng que tính của **Nam** có `5` hình vuông và `3` hình tam giác (*Bé điền đúng `5` và `3`*).
- **Trang 36 (`IMG20261116211116.jpg`) — Tiết 2 (Bài 4)**:
  - *Bài 4*: Quy luật dãy hình tuần hoàn chu kỳ 4: `[Vuông, Vuông, Tam giác, Tròn]` (*Bé tự đánh số `1, 2, 3, 4` lên từng hình và khoanh `B. Hình vuông` – Đúng*).

#### Bài 8: Thực hành lắp ghép, xếp hình (1 Tiết — Trang 36 đến Trang 37)
- **Trang 36 (`IMG20261116211116.jpg`) — Bài 1**:
  - *Đề bài*: Cắt 1 tờ giấy hình vuông thành **3 hình tam giác** (1 tam giác vuông cân lớn + 2 tam giác vuông cân nhỏ). Hãy kẻ đường chia trên 4 hình đích: `a) Ngôi nhà`, `b) Hình thang cân`, `c) Hình chữ nhật`, `d) Tam giác vuông cân lớn` để thể hiện cách ghép từ 3 hình tam giác đó.
  - *Trạng thái*: Bé chia đúng hình `a` và hình `d`; hình `c` chia đúng 2 đường chéo nhưng kẻ dư 1 đường dọc ở giữa; hình `b` (hình thang) kẻ chưa đúng.
- **Trang 37 (`IMG20261116211118.jpg`) — Bài 2**:
  - *Đề bài*: Nối 4 tấm bìa bị khuyết một phần với mảnh bìa bù khuyết tương ứng để ghép thành hình chữ nhật, hình tròn, hình tam giác, hình vuông (*Bé nối đúng 100%, còn biết vẽ phác đỉnh tam giác bị thiếu trước khi nối*).

#### Bài 9: Luyện tập chung Chủ đề 2 (1 Tiết — Trang 37 đến Trang 38)
- **Trang 37 (`IMG20261116211118.jpg`) — Bài 1 & Bài 2a**:
  - *Bài 1*: Nối 4 đồ vật (Bức tranh vuông, Bánh xe ô tô tròn, Móc áo tam giác, Cánh cửa chữ nhật) với hình phẳng tương ứng (*Bé bỏ trống*).
  - *Bài 2a*: Tìm hình ở dấu `?` trong dãy chu kỳ 3: `[Chữ nhật đứng – Chữ nhật ngang – Tròn]` (*Bé bỏ trống*).
- **Trang 38 (`IMG20261116211121.jpg`) — Bài 2b, Bài 3, Bài 4**:
  - *Bài 2b*: Tìm hình ở dấu `?` trong dãy chu kỳ 4 kết hợp hình dạng & kích thước: `[Tròn nhỏ – Tròn to – Vuông nhỏ – Vuông to]` (*Bé khoanh `B. Hình tròn nhỏ` – Đúng*).
  - *Bài 3*: **Toán đố que tính**: Cho lưới ô vuông $2\times 2$ xếp bằng 12 que tính (tạo thành 5 hình vuông: 4 vuông nhỏ + 1 vuông lớn). Yêu cầu: *"Gạch bỏ đi 2 que tính để hình bên chỉ còn lại 2 hình vuông."* (*Bé bỏ trống chưa làm*).
  - *Bài 4*: **Rô-bốt lắp xe**: Chọn bộ chi tiết hình học (A, B, C, D) đủ để ghép chiếc xe mẫu (1 chữ nhật dài, 2 hình tròn bằng nhau, 1 vuông to, 2 vuông nhỏ, 4 tam giác nhỏ) (*Bé khoanh `D` – Đúng*).

---

### CHỦ ĐỀ 3: PHÉP CỘNG, PHÉP TRỪ TRONG PHẠM VI 10 (Trang 39 – Trang 63 | Bài 10 – Bài 13)

#### Bài 10: Phép cộng trong phạm vi 10 (6 Tiết — Trang 39 đến Trang 46)
- **Trang 39 (`IMG20261116211124.jpg`) — Tiết 1 (Bài 1, 2: Phép cộng trong phạm vi 5, 6)**:
  - *Bài 1*: Đếm gộp thỏ trắng và thỏ đen: `a) 1 + 2 = 3`, `b) 2 + 2 = 4`, `c) 4 + 1 = 5`, `d) 1 + 3 = 4`.
  - *Bài 2*: Tự lập phép cộng từ tranh: `a) 2 chú chó đen + 3 chú chó đốm -> 2 + 3 = 5`, `b) 4 mèo trong thùng + 2 mèo ngoài thùng -> 4 + 2 = 6`.
  - *Trạng thái*: Bé làm đúng 100% kết quả bằng bút chì, nhưng hai chữ số `5` đều bị viết ngược.
- **Trang 40 (`IMG20261116211127.jpg`) — Tiết 1 (Bài 3, 4) & Tiết 2 (Bài 1)**:
  - *Bài 3a*: Liên hệ sơ đồ gộp số với phép cộng: `3 + 5 = 8`, `2 + 4 = 6`, `1 + 7 = 8`.
  - *Bài 3b*: **Tháp cộng 3 tầng** (hai số liền kề tầng dưới cộng thành số tầng trên): Đáy `(1)(1)(2) -> (2)(3) -> (5)`; Đáy `(1)(2)(2) -> (3)(4) -> (7)`.
  - *Bài 4*: Khay bánh quy có 4 bánh tròn và 2 bánh vuông -> Chọn phép tính `C. 4 + 2 = 6`.
  - *Tiết 2 – Bài 1*: Các phép cộng bằng 6 qua hình xe ô tô xanh và đen: `5 + 1 = 6`, `3 + 3 = 6`, `2 + 4 = 6`, `1 + 5 = 6`.
  - *Trạng thái*: Đã làm và chấm `✓` đỏ toàn bộ.
- **Trang 41 (`IMG20261116211129.jpg`) — Tiết 2 (Bài 1 tiếp, Bài 2, 3, 4)**:
  - *Bài 1 (tiếp)*: `4 + 3 = 7`, `4 + 2 = 6` (ô `4 + 2 = 6` có chữ số `6` do bút đỏ ghi sửa).
  - *Bài 2 (Tính nhẩm)*: `3 + 4 = 7`, `4 + 5 = 9`, `5 + 3 = 8`, `1 + 4 = 5`, `6 + 1 = 7`, `2 + 7 = 9` (*Đúng 6/6, có `✓` đỏ*).
  - *Bài 3*: Điền số còn thiếu qua tranh phân loại (3 cua to + 2 cua nhỏ: `3 + 2 = 5`; 1 táo to + 5 táo nhỏ: `1 + 5 = 6`; 2 mèo trắng + 3 mèo tam thể: `2 + 3 = 5`) (*Đúng 3/3, có `✓` đỏ*).
  - *Bài 4*: **Tìm số hạng chưa biết**: `2 + [1] = 3`, `1 + [4] = 5`, `3 + [1] = 4`, `2 + [4] = 6`, `2 + [2] = 4`, `1 + [6] = 7` (*Ban đầu bé cộng nhầm hai số đã cho, sau đã tẩy sửa lại đúng cả 6 câu và được chấm `✓` đỏ*).
- **Trang 42 (`IMG20261116211132.jpg`) — Tiết 3 (Phép cộng trong phạm vi 10)**:
  - *Bài 1*: Tranh tình huống "thêm vào": `1 + 3 = 4` (mèo chạy tới), `2 + 4 = 6` (cắm thêm hoa vào bình).
  - *Bài 2*: Lập phép cộng từ tranh: `a) 3 thỏ bờ trái + 5 thỏ bờ phải -> 3 + 5 = 8` (*bé viết số 5 ngược, bị bút đỏ phê **"Số ngược!"** kèm mẫu số `5`*), `b) 3 chim trên cành + 4 chim bay tới -> 3 + 4 = 7`.
  - *Bài 3 (Tính nhẩm tổng bằng 10)*: `3 + 7 = 10`, `4 + 6 = 10`, `5 + 5 = 10`, `1 + 9 = 10`, `6 + 4 = 10`, `2 + 8 = 10` (*Đúng 6/6, `✓` đỏ*).
  - *Bài 4 (Đ, S?)*: `a) 4 + 3 = 6 [S]`, `b) 7 + 2 = 9 [Đ]`, `c) 1 + 5 = 6 [Đ]`, `d) 6 + 3 = 8 [S]` (*Đúng 4/4, `✓` đỏ*).
- **Trang 43 (`IMG20261116211134.jpg`) — Tiết 4 (Phép cộng với số 0)**:
  - *Bài 1 (Tính nhẩm)*: `0 + 3 = 3`, `4 + 4 = 8`, `9 + 0 = 9`, `3 + 0 = 3`, `8 + 0 = 8`, `0 + 9 = 9`, `1 + 2 = 3`, `2 + 6 = 8`, `4 + 5 = 9` (*Đúng 9/9, `✓` đỏ*).
  - *Bài 2*: Nối 6 lá thư ghi phép cộng (`7+0, 2+2, 5+3, 6+0, 8+1, 0+5`) với hòm thư kết quả (`4, 5, 6, 7, 8, 9`) (*Đúng 100%, `✓` đỏ*).
  - *Bài 3*: Bảng cộng theo cột dọc (`2+3=5`, `3+7=10`, `4+0=4`, `5+2=7`, `6+4=10`, `7+1=8`) (*Ban đầu bé nhầm sang phép trừ ở vài cột nên giáo viên khoanh đỏ dấu `+` và chấm `S` đỏ, bé đã sửa lại bằng bút chì*).
  - *Bài 4a*: Rổ trái có 6 quả lê, rổ phải trống không (0 quả lê) -> `6 + 0 = 6` (*Đúng, `✓` đỏ*).
- **Trang 44 (`IMG20261116211137.jpg`) — Tiết 4 (Bài 4b) & Tiết 5 (Tính chất giao hoán của phép cộng)**:
  - *Bài 4b (Tiết 4)*: Dây phơi trên có 10 chiếc kẹp trống (0 khăn), dây dưới có 10 chiếc khăn -> `0 + 10 = 10` (*Ban đầu bé đếm 10 cái kẹp nên viết `10 + 10 = 10`, sau đã tẩy chữ số 1 thành `0 + 10 = 10`, có `✓` đỏ*).
  - *Tiết 5 – Bài 1*: Quan sát hình để thấy tính chất giao hoán:
    - `a) 1 viên bi xanh và 6 viên bi trắng`: `1 + 6 = 7` và `6 + 1 = 7`.
    - `b) 2 áo cam và 3 áo xanh`: `2 + 3 = 5` và `3 + 2 = 5`.
  - *Tiết 5 – Bài 2 (Tính nhẩm)*: 9 phép cộng trong phạm vi 10 (*Đúng 9/9, có `✓` đỏ*).
- **Trang 45 (`IMG20261116211139.jpg`) — Tiết 5 (Bài 3, 4) & Tiết 6 (Bài 1a)**:
  - *Bài 3 (Tiết 5)*: Rô-bốt viết 5 phép tính lên bảng: `3 + 3 = 5` (Sai), `5 + 4 = 9` (Đúng), `2 + 8 = 9` (Sai), `7 + 3 = 10` (Đúng), `2 + 0 = 0` (Sai). Hỏi có mấy phép tính sai? (*Đáp án đúng là `C. 3 phép tính`; ban đầu bé khoanh `C`, sau lại tẩy đi khoanh `B. 2 phép tính`*).
  - *Bài 4 (Tiết 5)*: Lập phép cộng từ tranh: `a) 6 bạn kéo co + 2 bạn chạy tới -> 2 + 6 = 8` (*Đúng*), `b) 5 quả rụng dưới đất + 3 quả trên cây -> 5 + 3 = 8` (*Bé viết nhầm thành `6 + 2 = 8`*).
  - *Tiết 6 – Bài 1a*: Bảng cộng theo cột (`3+5=8`, `0+8=8`, `7+3=10`, `2+5=7`, `8+1=9`, `1+9=10`) (*Bé làm sai 2 cột: `2 + 5 = 8` và `8 + 1 = 7` do nhầm sang phép trừ*).
- **Trang 46 (`IMG20261116211142.jpg`) — Tiết 6 (Bài 1b, 2, 3, 4: Cộng liên tiếp 3 số & Toán quy luật)**:
  - *Bài 1b*: Tìm số hạng chưa biết: `7 + [0] = 7`, `2 + [8] = 10`, `4 + [2] = 6`, `0 + [9] = 9`, `5 + [4] = 9`, `3 + [6] = 9` (*Bé làm đúng 6/6*).
  - *Bài 2*: **Cộng liên tiếp 3 số**: `a) 3 + 2 + 3 = 8`, `b) 4 + 2 + 4 = 10`, `c) 5 + 1 + 4 = 10` (*Bé ghi số trung gian `5, 6, 6` ở dưới và tính đúng cả 3 câu*).
  - *Bài 3*: Trên trời có 6 con diều (`3+5`, `2+4`, `6+0`, `3+3`, `7+1`, `2+7`). Hỏi có bao nhiêu con diều có kết quả bằng 6? (*Bé tính và ghi tổng lên từng con diều rồi khoanh `C. 3 con diều` – Đúng*).
  - *Bài 4*: Quy luật số trên 4 chú người tuyết (Đầu + Ngực = Bụng): `(2, 1 -> 3)`, `(3, 4 -> 7)`, `(6, 2 -> 8)`, `(4, 5 -> [9])` (*Bé điền `9` – Đúng*).

> **RANH GIỚI TIẾN ĐỘ**: Toàn bộ **25 trang tiếp theo (từ Trang 47 đến Trang 71)** hiện đang để trắng (bé chưa làm). Đây là phần nội dung trọng tâm cần đón đầu khi xây dựng ứng dụng 3D!

#### Bài 11: Phép trừ trong phạm vi 10 (6 Tiết — Trang 47 đến Trang 55) — *[Chưa làm]*
- **Trang 47 (`IMG20261116211146.jpg`) — Tiết 1 (Ý nghĩa "Bớt đi" của phép trừ)**:
  - *Bài 1 (Số?)*: `a)` Rổ 7 quả chuối, tay lấy đi 2 quả: `7 - [2] = [5]`; `b)` Cành cây có 8 con chim, 3 con bay đi: `8 - [3] = [5]`.
  - *Bài 2*: Nối 4 hình các que/ly kem bị gạch chéo bớt (`6 gạch 2`, `9 gạch 4`, `8 gạch 3`, `7 gạch 3`) với 4 thẻ phép trừ (`8 - 3 = 5`, `6 - 2 = 4`, `7 - 3 = 4`, `9 - 4 = 5`).
- **Trang 48 (`IMG20261116211150.jpg`) — Tiết 1 (Bài 3, 4) & Tiết 2 (Bài 1)**:
  - *Bài 3 (Tiết 1)*: Đếm số quả còn lại sau khi ăn bớt một số quả (chỉ còn cuống/vỏ/lõi): 9 quả dâu ăn 3 (`9 - 3 = 6`), 7 quả chuối ăn 4 (`7 - 4 = 3`), 8 quả măng cụt ăn 1 (`8 - 1 = 7`), 8 quả táo ăn 2 (`8 - 2 = 6`).
  - *Bài 4 (Tiết 1)*: Bánh sinh nhật có 7 cây nến, thổi tắt 2 cây (bốc khói), còn 5 cây đang cháy -> Khoanh `A. 7 - 2 = 5`.
  - *Tiết 2 – Bài 1 (Ý nghĩa "Tách nhóm" của phép trừ)*: Có 5 con mèo, trong đó 2 con đang ngủ. Hỏi có mấy con đang thức? Điền sơ đồ tách `(5)` gồm `(2)` và `(3)` $\rightarrow$ Phép trừ: `5 - 2 = 3`.
- **Trang 49 (`IMG20261116211151.jpg`) — Tiết 2 (Bài 2, 3, 4: Liên hệ Sơ đồ Tách số với Phép trừ)**:
  - *Bài 2*: Nhóm 4 ô tô tách thành 3 ô tô đen và 1 ô tô xanh $\rightarrow$ Sơ đồ `4` gồm `3` và `1` $\rightarrow$ `4 - 3 = 1`.
  - *Bài 3*: **Ngôi nhà số (Gia đình phép trừ)**:
    - Nhà 1: Mái `(7)` gồm `(2)` và `(5)` $\rightarrow$ `7 - 2 = 5`, `7 - 5 = 2`.
    - Nhà 2: Mái `(8)` gồm `(7)` và `(1)` $\rightarrow$ `8 - 7 = 1`, `8 - 1 = 7`.
    - Nhà 3: Mái `(9)` gồm `(6)` và `(3)` $\rightarrow$ `9 - 6 = 3`, `9 - 3 = 6`.
  - *Bài 4*: Khung có 10 ô vuông (3 xanh dương, 7 hồng cam) $\rightarrow$ Tự lập phép trừ `10 - 3 = 7` (hoặc `10 - 7 = 3`).
- **Trang 50 (`IMG20261116211156.jpg`) — Tiết 3 (Bài 1, 2)**:
  - *Bài 1*: Tính phép trừ qua 4 tranh tình huống: 7 chú thỏ (1 thỏ đốm) `7 - 1 = 6`; 6 con mèo (2 mèo mẹ) `6 - 2 = 4`; 7 con chim (3 con bay đi) `7 - 3 = 4`; 7 bạn nhỏ ở cầu trượt (2 bạn đi về) `7 - 2 = 5`.
  - *Bài 2*: Tô màu các khinh khí cầu ghi phép trừ có kết quả bằng 5 trong 6 khinh khí cầu (`7-4`, `8-5`, `6-1`, `9-4`, `10-3`, `5-1` $\rightarrow$ tô `6 - 1` và `9 - 4`).
- **Trang 51 (`IMG20261116211157.jpg`) — Tiết 3 (Bài 3, 4) & Tiết 4 (Bài 1, 2)**:
  - *Bài 3 (Tiết 3)*: Bảng trừ theo cột dọc (`5-3=2`, `6-4=2`, `3-2=1`, `10-5=5`, `8-4=4`, `7-6=1`).
  - *Bài 4 (Tiết 3)*: Cây có tất cả 8 quả, rụng xuống gốc 5 quả, trên cành còn 3 quả $\rightarrow$ Khoanh `D. 8 - 5 = 3`.
  - *Tiết 4 – Bài 1 (Phép trừ với số 0)*: Tính nhẩm `3 - 0 = 3`, `8 - 0 = 8`, `2 - 0 = 2`, `6 - 5 = 1`, `9 - 1 = 8`, `10 - 0 = 10`.
  - *Tiết 4 – Bài 2*: Nối con diều hình bướm (`9-2`, `7-5`, `10-5`) với ống dây diều có cùng kết quả (`9-4`, `10-3`, `8-6`).
- **Trang 52 (`IMG20261116211201.jpg`) — Tiết 4 (Bài 3, 4) & Tiết 5 (Bài 1)**:
  - *Bài 3 (Tiết 4)*: Bé gái tuột tay làm bay mất cả 5 quả bóng bay $\rightarrow$ Lập phép trừ một số trừ đi chính nó: `5 - 5 = 0`.
  - *Bài 4 (Tiết 4 - Đ, S?)*: `a) 7 - 3 = 5 [S]`, `b) 10 - 6 = 2 [S]`, `c) 8 - 8 = 0 [Đ]`, `d) 8 - 0 = 8 [Đ]` (phân biệt `8 - 8 = 0` với `8 - 0 = 8`).
  - *Tiết 5 – Bài 1*: Tính nhẩm 6 phép trừ và 4 đoàn tàu phép trừ (`10 - 9 = 1`, `8 - 2 = 6`, `9 - 7 = 2`, `7 - 7 = 0`).
- **Trang 53 (`IMG20261116211203.jpg`) — Tiết 5 (Bài 2, 3, 4)**:
  - *Bài 2*: Tô màu các bông hoa hướng dương ghi phép trừ có kết quả **bé hơn 5** (`9-6=3`, `8-4=4`, `5-1=4` trong 6 bông hoa).
  - *Bài 3*: **Tìm số trừ chưa biết (`a - [ ] = c`)**: `5 - [3] = 2`, `7 - [6] = 1`, `8 - [7] = 1`, `6 - [2] = 4`, `10 - [10] = 0`, `4 - [3] = 1`.
  - *Bài 4*: Tranh 9 chú sóc quanh gốc cây (4 chú trên thân cây, 5 chú dưới đất) $\rightarrow$ `[9] - [4] = 5`.
- **Trang 54 (`IMG20261116211207.jpg`) — Tiết 6 (Bài 1, 2: Trừ liên tiếp 3 số `a - b - c`)**:
  - *Bài 1*: Cây chanh có 6 quả. Đợt 1 hái 1 quả (`6 - 1 = 5`). Đợt 2 hái tiếp 2 quả (`5 - 2 = 3`). Tổng kết: `6 - 1 - 2 = 3`.
  - *Bài 2 (Tính)*: `a) 7 - 2 - 4 = 1`, `b) 10 - 1 - 9 = 0`, `c) 8 - 2 - 3 = 3`.
- **Trang 55 (`IMG20261116211209.jpg`) — Tiết 6 (Bài 3, 4)**:
  - *Bài 3*: Kiểm tra 6 phép trừ trên bảng trắng xem có bao nhiêu phép tính đúng (`10-2=4` S, `6-5=1` Đ, `7-6=4` S, `5-3=2` Đ, `4-4=0` Đ, `9-2=7` Đ $\rightarrow$ Khoanh `D. 4 phép tính`).
  - *Bài 4*: **Toán đố que tính của Việt**: Việt xếp que tính thành phép tính `9 - 8 = 9`. Hãy bỏ đi 1 que tính để được phép tính đúng ($\rightarrow$ Bỏ que ngang ở giữa số `8` để biến thành số `0`, được phép tính đúng `9 - 0 = 9`).

#### Bài 12: Bảng cộng, bảng trừ trong phạm vi 10 (3 Tiết — Trang 55 đến Trang 59) — *[Chưa làm]*
- **Trang 55, 56, 57 (`IMG...1209`, `IMG...1213`, `IMG...1214`) — Tiết 1 (Bảng cộng trong phạm vi 10)**:
  - *Bài 1 (Trang 55)*: Bảng các cặp số có tổng bằng 10 (`9+1, 8+2, 7+3, 6+4, 5+5, 4+6, 3+7, 2+8, 1+9`).
  - *Bài 2 (Trang 56)*: Hoàn thiện bảng cộng tổng hợp từ bảng cộng 2 đến bảng cộng 7 trong phạm vi 10.
  - *Bài 3 (Trang 56)*: Nối 6 đám mây phép cộng với 4 giọt mưa kết quả (`7, 8, 9, 10`) và đếm số đám mây có tổng bằng 7, bằng 10.
  - *Bài 4 (Trang 57)*: Hai cây táo (cây trái 6 quả, cây phải 4 quả) $\rightarrow$ Lập phép cộng `6 + 4 = 10`.
- **Trang 57, 58 (`IMG...1214`, `IMG...1217`) — Tiết 2 (Bảng trừ trong phạm vi 10)**:
  - *Bài 1 (Trang 57)*: Bảng trừ `8 trừ đi một số` (`8 - 8 = 0`, `8 - 7 = 1`, ..., `8 - 0 = 8`).
  - *Bài 2 (Trang 57)*: Hoàn thiện bảng trừ tổng hợp từ `5 trừ đi một số` đến `10 trừ đi một số`.
  - *Bài 3 (Trang 58)*: Khoanh vào các lá cờ có hiệu bằng 2 (`2 - 0`, `6 - 4`, `10 - 8`).
  - *Bài 4 (Trang 58)*: Lọ hoa có 8 bông, lấy ra đặt trên bàn 2 bông, trong lọ còn 6 bông. Chọn phép tính **tìm số hoa còn lại trong lọ** ($\rightarrow$ `B. 8 - 2 = 6`, phân biệt với bẫy `C. 8 - 6 = 2`).
- **Trang 58, 59 (`IMG...1217`, `IMG...1218`) — Tiết 3 (Quan hệ giữa Phép cộng và Phép trừ)**:
  - *Bài 1 (Trang 58)*: **Bộ 4 phép tính cộng – trừ (Fact Family)** từ 2 đĩa quả:
    - `a)` 5 quả cherry và 4 quả cherry: `5 + 4 = 9`, `4 + 5 = 9`, `9 - 4 = 5`, `9 - 5 = 4`.
    - `b)` 4 quả đào và 2 quả đào: `4 + 2 = 6`, `2 + 4 = 6`, `6 - 2 = 4`, `6 - 4 = 2`.
  - *Bài 2 (Trang 59)*: Chuỗi phép tính mũi tên đảo ngược: `a) [4] + 3 -> [7] - 3 -> [4]`, `b) (9) - 2 -> (7) + 3 -> (10) - 5 -> (5)`.
  - *Bài 3 (Trang 59)*: Tô màu củ cà rốt ghi phép tính đúng (`5 - 4 = 1` và `5 + 5 = 10`; phát hiện lỗi `3 + 4 = 8` và `6 - 6 = 6`).
  - *Bài 4 (Trang 59)*: Đếm số con cá mang phép tính có kết quả bằng 7 (`10 - 3` và `0 + 7` $\rightarrow$ `2` con cá).

#### Bài 13: Luyện tập chung Chủ đề 3 (3 Tiết — Trang 60 đến Trang 63) — *[Chưa làm]*
- **Trang 60 (`IMG20261116211222.jpg`) — Tiết 1 (Bài 1, 2)**:
  - *Bài 1*: Từ phép cộng suy ra phép cộng giao hoán và hai phép trừ tương ứng (`5+4=9 -> 9-5=4, 9-4=5`; `6+0=6 -> 0+6=6, 6-6=0`).
  - *Bài 2*: **Khung 10 chấm tròn (Ten-Frame 9 hàng)**: Liên kết trực quan số chấm đỏ – số chấm trắng với cặp phép tính `a + b = 10` và `10 - a = b` từ `9 + 1` đến `1 + 9`.
- **Trang 61 (`IMG20261116211224.jpg`) — Tiết 1 (Bài 3, 4, 5) & Tiết 2 (Bài 1)**:
  - *Bài 3*: Nối 4 chú chó mang phép tính (`2+5`, `10-0`, `3+7`, `9-3`) với 3 ngôi nhà kết quả (`6, 7, 10`), tìm ngôi nhà nối với 2 chú chó (nhà số `10`).
  - *Bài 4*: Chuỗi mũi tên `4 -> (+5) -> 9 -> (-6) -> 3 -> (+7) -> 10` và Tháp cộng 4 tầng nghiêng.
  - *Bài 5*: **Đại số sơ cấp (Hình che số)**: Biết `[Hình tròn] + [Hình tròn] = 10` và `8 - [Hình tròn] = [Hình tam giác]`. Tìm số dưới hình tam giác ($\rightarrow$ Tròn = `5`, Tam giác = `8 - 5 = 3`).
  - *Tiết 2 – Bài 1*: Khoanh các đám mây có kết quả bằng 5 (`2+3, 5-0, 0+5, 6-1`).
- **Trang 62 (`IMG20261116211228.jpg`) — Tiết 2 (Bài 2, 3, 4)**:
  - *Bài 2*: Điền số vào 6 củ cải (`2 + [4]`, `9 - [3]`, `7 - [1]`, `6 + [0]`, `3 + [3]`, `10 - [4]`) nối vào chiếc rổ số `6`.
  - *Bài 3*: Tính 9 phép tính cộng/trừ và xét Đúng/Sai mệnh đề thống kê số phép tính có kết quả bằng 6.
  - *Bài 4*: Mê cung Vịt con đi theo các ngã rẽ có phép tính đúng (`2 + 5 = 7` $\rightarrow$ `9 - 9 = 0` đến `C. Vũng nước`; tránh bẫy `5 + 0 = 0`).
- **Trang 63 (`IMG20261116211230.jpg`) — Tiết 3 (Bài 1, 2, 3, 4, 5)**:
  - *Bài 1 & 2*: Lập phép cộng từ 2 đĩa chuối (`4 + 3 = 7`) và đàn chim bay tới (`5 + 3 = 8`).
  - *Bài 3 (`>, <, =`?)*: **So sánh một số với một biểu thức hoặc hai biểu thức**: `7 > 2 + 4`, `3 + 1 = 4`, `10 - 8 = 2`, `4 + 4 > 7`, `6 < 4 + 3`, `10 - 1 > 8`.
  - *Bài 4*: Đĩa táo còn 6 quả nguyên và 3 lõi/hạt táo đã ăn $\rightarrow$ `9 - 3 = 6`.
  - *Bài 5*: Nối 2 khung bàn tay để tổng số ngón tay giơ lên bằng 10 và viết 4 phép cộng tương ứng (`8+2=10`, `6+4=10`, `9+1=10`, `7+3=10`, `5+5=10`).

---

### CHỦ ĐỀ 4: LÀM QUEN VỚI MỘT SỐ HÌNH KHỐI (Trang 64 – Trang 71 | Bài 14 – Bài 16) — *[Chưa làm]*

#### Bài 14: Khối lập phương, khối hộp chữ nhật (2 Tiết — Trang 64 đến Trang 67)
- **Trang 64 (`IMG20261116211237.jpg`) — Tiết 1 (Bài 1, 2)**:
  - *Bài 1*: Khoanh vào những hình là **khối lập phương** (phân biệt với khối hộp chữ nhật và khối trụ).
  - *Bài 2 (Đ, S?)*: Nhận biết **khối hộp chữ nhật** ở cả tư thế dựng đứng (`A`) và nằm ngang (`C`), phân biệt với khối nón (`B`) và khối trụ (`D`).
- **Trang 65 (`IMG20261116211238.jpg`) — Tiết 1 (Bài 3, 4) & Tiết 2 (Bài 1)**:
  - *Bài 3 (Tiết 1)*: Nối đồ vật thực tế (Khối Rubik, Kệ tủ 3 ngăn, Khối vuông, Tấm thớt gỗ) với `Khối lập phương` và `Khối hộp chữ nhật`.
  - *Bài 4 (Tiết 1)*: Đếm số khối lập phương (`3` khối) trong dãy 6 hình khối có kích thước và góc xoay khác nhau.
  - *Tiết 2 – Bài 1*: Quan sát 2 mô hình tháp 3D do **Mai** và **Nam** xếp để đếm số khối hộp chữ nhật và số khối lập phương thành phần.
- **Trang 66 (`IMG20261116211244.jpg`) — Tiết 2 (Bài 2, 3, 4)**:
  - *Bài 2*: **Đếm khối lập phương đơn vị trong vật thể 3D**:
    - Hình 1 (chữ $\Gamma$): `6` khối lập phương.
    - Hình 2 (cổng chữ U ngược): `5` khối lập phương (ít nhất).
    - Hình 3 (chữ T): `6` khối lập phương (bằng Hình 1).
  - *Bài 3*: Ghép các khối lập phương nhỏ thành 3 khối lớn: Hình A ($3\times 2\times 2 = 12$ khối), Hình B ($2\times 1\times 2 = 4$ khối), Hình C ($2\times 2\times 2 = 8$ khối) $\rightarrow$ Nhận biết chỉ có **Hình C ($2\times 2\times 2$)** tạo thành một **khối lập phương lớn**.
  - *Bài 4*: Tìm hình khối tiếp theo ở dấu `?` trong dãy quy luật chu kỳ 3: `[Hộp chữ nhật đứng – Hộp chữ nhật ngang – Khối lập phương]`.
- **Trang 67 (`IMG20261116211251.jpg`) — Tiết 2 (Bài 5)**:
  - *Bài 5*: Mai dùng 4 khối lập phương nhỏ xếp thành 3 hình: Hình A (chữ L), Hình B (cột đứng $1\times 1\times 4$), Hình C (khối dẹt $2\times 1\times 2$) $\rightarrow$ Nhận biết Hình `A` **không phải** là khối hộp chữ nhật.

#### Bài 15: Vị trí, định hướng trong không gian (2 Tiết — Trang 67 đến Trang 70)
- **Trang 67 (`IMG20261116211251.jpg`) — Tiết 1 (Bài 1, 2: Trước – Sau – Ở giữa / Trên – Dưới)**:
  - *Bài 1*: Đoàn tàu hỏa chạy về bên trái gồm các toa `7 - 2 - 4 - 5`: Toa `7` ở **trước** toa 2; Toa `5` ở **sau** toa 4; Toa `4` **ở giữa** toa 2 và toa 5.
  - *Bài 2*: Kệ 3 ngăn: Ngăn **trên cùng** để cốc, ngăn **ở giữa** để sách, ngăn **dưới cùng** để sách và chậu cây.
- **Trang 68 (`IMG20261116211256.jpg`) — Tiết 1 (Bài 3, 4, 5) & Tiết 2 (Bài 1)**:
  - *Bài 3*: Học sinh ngồi 2 hàng: **Hàng trước** có `5` bạn, **hàng sau** có `4` bạn, có tất cả `9` bạn.
  - *Bài 4 (Đ, S?)*: Đếm sách ở ngăn trên cùng (6 quyển), ngăn giữa (8 quyển), ngăn dưới cùng (5 quyển) của giá sách.
  - *Bài 5*: **Câu hỏi tinh mắt**: Hàng trên có 5 chuột túi mẹ, trong túi bụng của 3 chuột túi mẹ có 3 chuột túi con $\rightarrow$ Tổng cộng hàng trên có `8` con chuột túi!
  - *Tiết 2 – Bài 1 (Trái – Phải)*: Phân biệt khối hộp chữ nhật ở **bên trái**, khối lập phương ở **bên phải**.
- **Trang 69 (`IMG20261116211258.jpg`) — Tiết 2 (Bài 2, 3, 4)**:
  - *Bài 2 & Bài 3*: Định hướng thứ tự **Từ trái sang phải** vs **Từ phải sang trái** và vị trí **Ở giữa** trên dãy hình phẳng (`Hình vuông – Hình tam giác – Hình tròn`).
  - *Bài 4*: **Định hướng 3 mặt nhìn thấy của Khối Xúc Xắc 3D**: Xác định hình vẽ trên **Mặt trước** (Hình tròn), **Mặt trên** (Chiếc lá), **Mặt bên phải** (Cây kem ốc quế).
- **Trang 70 (`IMG20261116211304.jpg`) — Tiết 2 (Bài 5)**:
  - *Bài 5*: **Câu hỏi tư duy lọc điều kiện + định hướng**: Có 10 bạn học sinh (cả nam và nữ) xếp hàng ngang. Bạn **Việt** đứng thứ 5 nếu đếm cả nam và nữ từ trái sang, nhưng câu hỏi là: *"Từ trái sang phải, Việt là **bạn nam** thứ mấy?"* ($\rightarrow$ Đáp án: `C. 3`).

#### Bài 16: Luyện tập chung Chủ đề 4 (1 Tiết — Trang 70 đến Trang 71)
- **Trang 70 (`IMG20261116211304.jpg`) — Bài 1 (Đ, S?)**:
  - Cho 6 khối 3D `A, B, C, D, E, G`: Phân loại khối lập phương (`B, D`) và khối hộp chữ nhật (`A, G` — loại trừ khối trụ `E` và khối nón `C`).
- **Trang 71 (`IMG20261116211306.jpg`) — Bài 2, 3, 4**:
  - *Bài 2*: Quan sát viên xúc xắc 3D và đếm số chấm trên từng mặt: **Mặt trên** có `5` chấm, **Mặt bên phải** có `4` chấm, **Mặt trước** có `6` chấm.
  - *Bài 3 (Đ, S?)*: **Bài toán Bảo toàn Số lượng Khối 3D**: So sánh tháp đứng cao 4 tầng ($2\times 1\times 4 = 8$ khối lập phương nhỏ) và khối lập phương lớn ($2\times 2\times 2 = 8$ khối lập phương nhỏ) $\rightarrow$ Hai hình có số khối lập phương nhỏ **bằng nhau** (cùng bằng 8), và hình bên phải là khối lập phương.
  - *Bài 4*: 4 chú vịt đội 4 hình (Tròn, Chữ nhật, Tam giác, Vuông) xếp hàng đi về bên trái:
    - Có `3` con vịt đi **sau** con vịt đội hình tròn.
    - Có `2` con vịt đi **trước** con vịt đội hình tam giác.
    - Có `2` con vịt đi **giữa** con vịt đội hình tròn và con vịt đội hình vuông.

---

## PHẦN 4: BẢN THIẾT KẾ CHUYỂN HÓA BASELINE SANG CHƯƠNG TRÌNH TOÁN ỨNG DỤNG 3D LỚP 1 (`toanlop1-ungdung`)

Dựa trên Baseline 16 bài học của sách bài tập và 5 điểm nghẽn thực tế của bé, chương trình **Toán Lớp 1 Ứng Dụng 3D WebGL** (dùng chung engine `vendor/three.min.js` + `vendor/bg3d-kit.js`) được quy hoạch thành **6 Trạm Mô Phỏng 3D Trọng Tâm** bao phủ toàn bộ Học kỳ 1:

### Trạm 3D #1: Đếm, So Sánh (`>, <, =`) & Bẫy Số 0 — *"Hạm Đội Tàu Hải Tặc & Khay Kho Báu 3D"*
- **Bao phủ Baseline**: Bài 1, Bài 2, Bài 3, Bài 4, Bài 6 (Chủ đề 1 – Trang 4 đến 20, 27 đến 32).
- **Cơ chế 3D & Tương tác**:
  - Bấm trực tiếp vào từng vật thể 3D (đùi thịt, rương vàng, xe đua, toa tàu số từ `0` đến `10`) để vật thể nảy lên kèm giọng đọc tiếng Việt (`window.speechSynthesis`) và hiệu ứng nối tương ứng 1–1 bằng tia sáng 3D (như bài Khỉ & Chuối Trang 31, Hoa & Bình Trang 13).
  - **Cầu Bập Bênh So Sánh 3D (`>`, `<`, `=`)**: Đặt 2 nhóm vật 3D lên 2 đầu cầu bập bênh $\rightarrow$ Cầu nghiêng về bên nặng hơn và xoay ký hiệu hàm cá sấu 3D `>`, `<`, `=` ở chính giữa.
- **Chế độ "Thử Phá 3D" (Khắc phục lỗi thực tế của bé)**:
  - **Bẫy Khay Trứng Rỗng & Kẹp Áo Trống (Số 0)**: Hiện khay trứng 6 lỗ nhưng không có quả trứng nào (Trang 10) hoặc dây phơi 10 cái kẹp trống (Trang 44). Nếu bé bấm chọn `6` hoặc `10` thay vì `0`, camera 3D bay sát vào khay rỗng và lắc khay kêu *"Keng! Rỗng không (0 quả)!"*.
  - **Hướng dẫn nét viết chống ngược số `2, 3, 5, 6`**: Khi số xuất hiện, có hạt sáng chạy theo chiều viết chuẩn để bé không viết ngược gương.

### Trạm 3D #2: Tách – Gộp Số Phạm Vi 10 ("Mấy và Mấy") — *"Thanh Gạch Lego & Đàn Thú 3D Đa Thuộc Tính"*
- **Bao phủ Baseline**: Bài 5, Bài 6 (Trang 20 đến 26, Trang 32).
- **Cơ chế 3D & Tương tác**:
  - **Thanh Gạch Lego / Rương Kho Báu 10 Ngăn (Ten-Frame 3D)**: Cho thanh gồm `5, 6, 7, 8, 9, 10` khối Lego 3D. Bé dùng **Lưỡi Kiếm Ánh Sáng 3D** chém tách thanh gạch ở bất kỳ khớp nối nào để tách thành 2 phần bay vào **Sơ đồ 3 Vòng Tròn Tách – Gộp 3D** và **2 Xe Tải Chở Thùng Hàng 3D** (khớp chính xác với Bài 3 xe tải Trang 24 và Bài 4 ngôi sao tách 10 Trang 26).
  - **Bộ Lọc Phân Loại 3D (Multi-Attribute Sorter)**: Đàn 7 chú thỏ 3D (Trang 23) hoặc 8 chú chó/mèo 3D (Trang 32). Khi bé bấm nút lọc `Theo Kích thước (To/Nhỏ)`, `Theo Màu lông (Đen/Trắng)`, hoặc `Theo Trạng thái (Đang ngủ/Đang thức)`, các con vật 3D tự động chạy tách sang 2 sân khấu trái – phải!
- **Chế độ "Thử Phá 3D"**:
  - Khắc phục lỗi Trang 24 (chép nhầm `5 gồm 4 và 2` hoặc vẽ dư thùng hàng cho `6 gồm 5 và 1`): Nếu bé nạp `4` và `2` vào hộp chuẩn `5` ngăn, khối thứ 6 sẽ bị thừa và bật văng khỏi hộp kèm còi báo động!

### Trạm 3D #3: Phép Cộng Phạm Vi 10, Tìm Số Hạng Chưa Biết & Cộng 3 Số — *"Gara Siêu Xe & Tháp Năng Lượng 3D"*
- **Bao phủ Baseline**: Bài 10 (Chủ đề 3 – Trang 39 đến 46).
- **Cơ chế 3D & Tương tác**:
  - **Gara Đỗ Xe 3D (Giải quyết triệt để lỗi `a + [ ] = c` ở Trang 41)**: Gara có `6` ô đỗ phát sáng, trong đó đã có `2` xe đỗ sẵn (`2 + [ ] = 6`). Bé nhìn thấy ngay `4` ô trống đang nhấp nháy chờ xe chạy vào!
  - **Đảo Chiều Giao Hoán 3D (`a + b = b + a` – Trang 44)**: Bấm nút `🔄 Đổi chỗ 2 đội xe` để đội xe Cam (`2`) và đội xe Xanh (`3`) đổi vị trí trái – phải trên cầu, tổng số xe vẫn là `5`.
  - **Cộng Liên Tiếp 3 Tầng Tên Lửa (`a + b + c` – Trang 46)**: Lắp 3 tầng năng lượng `3 + 2 + 3`, hiển thị rõ nhãn tổng trung gian `5` ở khớp nối tầng 1–2 giống hệt cách bé viết số nhỏ bằng bút chì ở Trang 46!
- **Chế độ "Thử Phá 3D"**:
  - **Phá bẫy của Rô-bốt `2 + 0 = 0` (Trang 45)**: Cho 2 chiếc xe trong gara, bấm `+ 0 xe chạy vào`. Nếu bé đoán còn `0` xe, gara bật đèn chiếu sáng 2 chiếc xe vẫn đang nằm nguyên trong bãi: *"Cộng 0 là không thêm chiếc nào, vẫn còn nguyên 2 chiếc!"*.

### Trạm 3D #4: Phép Trừ Phạm Vi 10 & Gia Đình Cộng – Trừ — *"Bệ Phóng Tên Lửa, Thổi Nến 3D & Ngôi Nhà Số"* *(Đón đầu bài mới Trang 47–63)*
- **Bao phủ Baseline**: Bài 11, Bài 12, Bài 13 (Chủ đề 3 – Trang 47 đến 63 — phần bé sắp học trên lớp!).
- **Cơ chế 3D & Tương tác**:
  - **3 Mô hình Phép Trừ 3D trực quan**:
    1. *Bay đi / Xuất phát* (Trang 47, 50, 52): 8 chiếc máy bay/chim trên cành, bấm phóng 3 chiếc bay vút đi (`8 - 3 = 5`); hoặc tuột tay cả 5 quả bóng bay lên trời (`5 - 5 = 0`).
    2. *Thổi nến / Ăn quả / Rụng quả* (Trang 48, 51, 54): Chiếc bánh sinh nhật 3D có 7 ngọn nến đang cháy rực, bé bấm thổi tắt 2 ngọn nến bốc khói (`7 - 2 = 5`); hoặc cây chanh 3D có 6 quả, bấm hái 2 đợt liên tiếp (`6 - 1 - 2 = 3`).
    3. *Ngôi Nhà Gia Đình Số 3D (Fact Family – Trang 49, 58, 60)*: Ngôi nhà 3D có mái `(9)` gồm `(5)` và `(4)`, bấm mở 4 cánh cửa hiện ra bộ 4 phép tính liên hoàn: `5 + 4 = 9`, `4 + 5 = 9`, `9 - 5 = 4`, `9 - 4 = 5`.
  - **Câu đố Que tính Điện tử 3D của Việt (Trang 55)**: Xếp que tính 3D thành `9 - 8 = 9`, cho bé bấm nhấc 1 que tính ở giữa số `8` ra để biến thành `9 - 0 = 9`!
- **Chế độ "Thử Phá 3D"**:
  - Phân biệt `8 - 0 = 8` (không chiếc xe nào chạy đi) với `8 - 8 = 0` (cả 8 chiếc xe chạy đi hết, gara trống trơn).
  - Bẫy câu hỏi Trang 58 (Lọ hoa 8 bông, lấy ra 2 bông đặt lên bàn: hỏi số hoa **còn trong lọ** `8 - 2 = 6` khác với hỏi số hoa **đặt trên bàn** `8 - 6 = 2`).

### Trạm 3D #5: Hình Học Phẳng, Cắt Ghép Tangram & Câu Đố Que Tính — *"Xưởng Thiết Kế & Bàn Ghép Hình 3D"*
- **Bao phủ Baseline**: Bài 7, Bài 8, Bài 9 (Chủ đề 2 – Trang 33 đến 38).
- **Cơ chế 3D & Tương tác**:
  - **Cắt Hình Vuông thành 3 Tam Giác 3D (Giải quyết bài khó Trang 36)**: Cho tấm gỗ hình vuông 3D, bấm cắt theo đường chéo thành 1 tam giác lớn + 2 tam giác nhỏ. Bé trực tiếp kéo – xoay từng miếng tam giác 3D lắp vào khung **Hình Thang**, **Hình Chữ Nhật**, **Ngôi Nhà**!
  - **Bàn Que Tính $2\times 2$ Tương Tác 3D (Giải quyết bài bỏ trống Trang 38)**: Hiển thị 12 que tính 3D xếp thành lưới $2\times 2$ (đang phát sáng 4 ô vuông nhỏ + 1 viền vuông lớn = 5 hình vuông). Bé thử bấm rút 2 que tính bất kỳ $\rightarrow$ Hệ thống đếm tự động số hình vuông khép kín còn lại cho đến khi bé tìm ra cách rút chỉ còn đúng `2 hình vuông`!
- **Chế độ "Thử Phá 3D"**:
  - Khắc phục lỗi nhầm Hình chữ nhật với Hình bình hành / Hình thang (Trang 34, 35): Thử lắp tấm kính Hình bình hành hoặc Hình thang vào khung cửa sổ Hình chữ nhật $\rightarrow$ Cửa bị hở toác góc chéo!

### Trạm 3D #6: Khối 3D (Lập Phương, Hộp Chữ Nhật) & Định Hướng Không Gian — *"Kiến Trúc Sư Khối Vuông & Xúc Xắc Không Gian 3D"* *(Đón đầu Chủ đề 4 Trang 64–71)*
- **Bao phủ Baseline**: Bài 14, Bài 15, Bài 16 (Chủ đề 4 – Trang 64 đến 71).
- **Cơ chế 3D & Tương tác**:
  - **Tách Rời & Bảo Toàn Khối Lập Phương 3D (Trang 65, 66, 71)**:
    - Dựng trực tiếp các khối ghép chữ $\Gamma$, chữ U, chữ T (Trang 66) và đặc biệt là cặp khối ở **Bài 3 Trang 71**: Cột cao $2\times 1\times 4$ (8 khối) đặt cạnh Khối lập phương $2\times 2\times 2$ (8 khối).
    - Khi bé bấm nút **`💥 Tách rời 3D`**, cả hai khối cùng bung ra thành từng khối lập phương nhỏ xếp hàng ngang đối diện nhau (8 khối = 8 khối), giúp bé thấy tận mắt: dù cột bên trái cao hơn nhưng số khối lập phương bằng hệt khối $2\times 2\times 2$ bên phải!
  - **Soi 3 Mặt Xúc Xắc & Đoàn Tàu Định Hướng Không Gian 3D (Trang 67, 68, 69, 70, 71)**:
    - Viên xúc xắc 3D khổng lồ (có chấm tròn hoặc hình vẽ Hình tròn / Chiếc lá / Cây kem như Trang 69, 71) cho phép bé xoay camera hoặc bấm nút **`Soi Mặt Trên`**, **`Soi Mặt Trước`**, **`Soi Mặt Bên Phải`**.
    - Hàng 10 bạn học sinh 3D (Trang 70 - tìm vị trí của bạn Việt) và 4 chú vịt đội hình khối 3D (Trang 71): Khi bé bấm chuyển chế độ *"Đếm tất cả các bạn"* vs *"Chỉ đếm các bạn nam (các bạn nữ lùi lại 1 bước)"*, bé hiểu ngay vì sao từ trái sang phải Việt đứng thứ 5 trong hàng nhưng lại là **bạn nam thứ 3**!

---

## PHẦN 5: QUY CHUẨN ĐẶC THÙ CHO HỌC SINH LỚP 1 — ÂM THANH GEMINI TTS, CHẾ ĐỘ ĐỌC, FONT CỠ LỚN & GAMEPLAY IPAD PRO M4 / MACBOOK AIR M3

Khác với học sinh Lớp 4 đã đọc thông viết thạo, bé Lớp 1 (6 tuổi) **đang mới học ghép vần, tập đọc và tập viết chữ số**. Vì vậy mọi bài học 3D trong `toanlop1-ungdung` bắt buộc tuân thủ 4 tiêu chuẩn kỹ thuật – sư phạm dưới đây:

### 5.1. Kiến trúc Âm thanh Kép (Gemini TTS từ `google.env` + Web Audio SFX) & Nút "Chế Độ Đọc"
1. **Sinh giọng đọc Tiếng Việt chất lượng cao qua Gemini API (`google.env`)**:
   - Sử dụng `GEMINI_API_KEY` trong file `google.env` để chạy script sinh trước (pre-generate) các tệp âm thanh giọng đọc tiếng Việt rõ ràng, truyền cảm cho toàn bộ câu hỏi, lời dẫn, lời khen, giải thích "Thử Phá 3D" và các tiếng đếm số (`"Không"`, `"Một"`, `"Hai"`, ..., `"Mười"`), lưu cục bộ trong thư mục `audio/`.
   - **Ưu điểm**: Khi bé chơi trên **iPad Pro M4** hay **MacBook Air M3**, âm thanh phát ra tức thì (0ms độ trễ), giọng đọc tự nhiên chuẩn tiếng Việt, không làm lộ API key trên trình duyệt và không bị phụ thuộc chất lượng giọng đọc mặc định của từng thiết bị.
   - **Cơ chế dự phòng (Fallback)**: Nếu có câu thoại động mới phát sinh, tự động fallback sang `window.speechSynthesis` (`lang = 'vi-VN'`) kết hợp bộ tạo âm thanh vật lý `AudioContext` (tiếng *"ting!"* cao dần theo nốt nhạc `Đô - Rê - Mi - Pha - Son...` khi bé chạm đếm từng vật thể 3D).
2. **Nút "Chế Độ Đọc" (`📖 Chế độ Đọc: BẬT / TẮT`) & Nút Loa `🔊` tại mọi thành phần**:
   - Trên thanh HUD trên cùng luôn có nút chuyển đổi lớn **`📖 Chế độ Đọc: BẬT`** (mặc định BẬT) kèm nút chọn tốc độ đọc **`🐢 Chậm (Tập đánh vần)` / `🐇 Vừa`**.
   - **Hiệu ứng Karaoke Tô Sáng Từ (Word-by-Word / Phrase Highlight)**: Khi giọng đọc vang lên, câu chữ tương ứng trên màn hình được tô sáng màu vàng ấm và phóng nhẹ, giúp bé **vừa nghe hiểu bài toán vừa nhìn mặt chữ để học đọc tiếng Việt**.
   - Mọi nút bấm thao tác (ví dụ: `➕ Thêm 3 xe`, `💥 Thử phá`, `🔪 Tách khối gạch`) đều có biểu tượng `🔊` hoặc tự đọc to nội dung nút khi bé chạm vào.

### 5.2. Chuẩn Font Chữ Cỡ Đại (Large Typography) & Chống Viết Ngược Số (`2, 3, 5, 6`)
1. **Kích thước chữ (Font Scale) thiết kế riêng cho mắt trẻ 6 tuổi**:
   - **Phép tính & Con số trung tâm (`3 + 4 = 7`, `8 - 3 = 5`, `6 < 9`)**: Cỡ chữ **`44px – 64px`**, nét đậm rõ (`font-weight: 800`), mã hóa màu trực quan (Nhóm 1: Xanh dương / Nhóm 2: Cam / Dấu phép tính: Đỏ tươi / Kết quả: Xanh lá hoặc Vàng).
   - **Câu hỏi & Lời thoại ngắn**: Cỡ chữ **`22px – 28px`**, câu văn ngắn gọn (tối đa 12–15 từ mỗi dòng), dùng từ vựng đúng chuẩn SGK *Kết nối tri thức với cuộc sống*.
   - **Nút bấm & Nhãn 3D nổi (`bg3d-label`)**: Cỡ chữ **`20px – 24px`**, không bao giờ dùng chữ nhỏ dưới `18px`.
2. **Hỗ trợ Nhận diện & Viết đúng chiều chữ số (Khắc phục lỗi viết ngược `5, 6, 3, 2`)**:
   - Sử dụng phông chữ bo tròn thân thiện với sách giáo khoa tiểu học (bộ chữ số rõ bụng, rõ móc).
   - Tích hợp **Mô-đun Tập Viết / Tập Vẽ Số Trên Màn Hình Cảm Ứng (`✍️ Bé Tập Viết Số`)**: Cho phép bé dùng ngón tay hoặc Apple Pencil trên iPad Pro M4 tô theo đường dẫn phát sáng có mũi tên chỉ chiều chuẩn của các số `2, 3, 5, 6` và dấu `>, <, =`.

### 5.3. Thiết kế Gameplay Đa Thiết Bị: iPad Pro M4 (11-inch) & MacBook Air M3
Chương trình được thiết kế để chạy mượt 120fps trên **iPad Pro M4 11-inch** ($2420 \times 1668\text{ px}$, viewport CSS $1194 \times 834\text{ px}$ ngang / $834 \times 1194\text{ px}$ dọc) và **MacBook Air M3** ($1470 \times 956\text{ px}$ CSS viewport):

| Tiêu chí kỹ thuật | Giải pháp cho iPad Pro M4 11-inch (Touch / Apple Pencil) | Giải pháp cho MacBook Air M3 (Trackpad / Chuột / Phím) |
| :--- | :--- | :--- |
| **Điều khiển Vật thể 3D** | **Direct Touch Raycasting (`pointerdown` / `pointerup`)**: Chạm trực tiếp ngón tay vào từng chiếc xe, quả táo, que tính, khối lập phương 3D để đếm, tách, gộp hoặc rút que tính. | Click chuột / chạm Trackpad trực tiếp vào vật thể 3D; hỗ trợ thêm phím tắt số `0–9` và phím `Space` để đọc lại câu hỏi. |
| **Kích thước Vùng Chạm (Hit Target)** | Mọi nút bấm UI cao tối thiểu **`56px – 64px`**, khoảng cách giữa các nút $\ge 12\text{px}$. Vật thể 3D có vùng nhận chạm (Invisible Hitbox Sphere) rộng hơn mô hình 25% để bé chạm không bao giờ trượt. | Nút bấm lớn dễ click, có phản hồi lún xuống (`transform: scale(0.96)`) ngay khi nhấn. |
| **Chống lỗi Cử chỉ Safari iPadOS** | Dùng `100dvw × 100dvh`, `touch-action: none` trên `<canvas>`, `-webkit-user-select: none`, `-webkit-touch-callout: none` để **chặn double-tap zoom** và chặn cuộn trang khi bé chạm nhanh liên tiếp để đếm từ 1 đến 10. | Xoay camera 360° mượt bằng kéo chuột/trackpad 1 ngón, zoom bằng cuộn 2 ngón trên trackpad. |
| **Mở khóa Âm thanh (Audio Unlock)** | Safari iPadOS yêu cầu tương tác người dùng trước khi phát âm thanh: Mỗi bài có nút lớn **`"🚀 BẮT ĐẦU CHƠI (BẬT TIẾNG)"`** ở màn hình chào để mở khóa đồng thời `AudioContext` và `<audio>` ngay cú chạm đầu tiên trên iPad. | Phát âm thanh mượt ngay khi bấm bắt đầu hoặc bấm nút `🔊`. |
| **Cách mở trên cả 2 máy** | 1. **Cách nhanh qua Wi-Fi nhà**: Trên MacBook Air M3 chạy `python3 -m http.server 8080`, trên iPad Pro M4 mở Safari vào `http://<IP-MacBook>:8080` (có thể chọn *"Thêm vào Màn hình chính / Add to Home Screen"* để chạy toàn màn hình như App iPad thật!).<br>2. **Cách Offline**: AirDrop thư mục bài học sang Tệp (Files) trên iPad. | Nhấp đúp mở trực tiếp file `index.html` (`file://`) hoặc mở qua `http://localhost:8080`. |


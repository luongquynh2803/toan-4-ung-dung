---
handoff-version: 1
generated: 2026-11-19T19:30:00+07:00
generator: ak:handoff@2.1.1
focus: "Đóng gói kinh nghiệm dự án Toán Ứng Dụng 3D (học từ nclamvn/bai-giang) để chuyển giao cho Agent khác và mở rộng cho bé trai học Lớp 1"
workspace: /Users/leekuan/toan-4-ung-dung
branch: Not captured in this session
head: Not captured in this session
---

# HANDOFF: Toán Ứng Dụng 3D WebGL (Lớp 4 & Mở rộng cho Bé Trai Lớp 1)

## Mission and current status
Focus: "Đóng gói kinh nghiệm dự án Toán Ứng Dụng 3D (học từ nclamvn/bai-giang) để chuyển giao cho Agent khác và mở rộng cho bé trai học Lớp 1".

Done:
- Nghiên cứu toàn bộ kiến trúc sư phạm và kỹ thuật của repo tham chiếu `https://github.com/nclamvn/bai-giang` (Sáng Ăn Khoai: ngôn ngữ thiết kế "Trang giấy & Kính lỏng", tách lõi toán học khỏi hình ảnh, tính năng "Soi chi tiết" `soi.js`, "Tách rời 3D" `tach.js`, thanh tốc độ `0.5x–2x`, và chế độ "Thử phá / Break Mode").
- Xây dựng bộ máy 3D WebGL dùng chung không cần máy chủ (`vendor/three.min.js` r128 UMD + `vendor/bg3d-kit.js` + `vendor/bg3d-kit.css`) hỗ trợ:
  - Cảnh 3D toàn màn hình (`100vw × 100vh`), bóng đổ mềm `PCFSoftShadowMap`, mặt biển 3D gợn sóng, điều khiển xoay Camera 360° và bay chuyển cảnh mượt (`flyTo`).
  - Raycasting bấm chọn vật thể 3D để mở **Thẻ Soi Chi Tiết 3D** (`tagPickable` / `openInspect`).
  - Nhãn số liệu HTML bám theo tọa độ 3D thời gian thực (`addLabel` + `project`).
  - Thư viện mô hình 3D dựng hoàn toàn bằng thuật toán hình học (`BG3D.models`: Tàu 3D Thousand Sunny, nhân vật Chibi 3D Luffy, Zoro, Sanji, Nami, Usopp, Franky, khối gạch Lego 3D có nút tròn, đùi thịt 3D, xe tải 3D, tên lửa 3 tầng 3D, sân bóng đá 3D).
- Hoàn thành 5 bài học 3D WebGL cho bé trai Lớp 4 (theo SGK Toán 4 - NXB Giáo dục Việt Nam) và cổng chính `index.html` có sân khấu 3D trực tiếp + công cụ tạo Prompt cho Bố.
- Xác lập chiến lược an toàn pháp lý / bản quyền cho việc quay YouTube và chia sẻ GitHub (không dùng tài nguyên ảnh/nhạc gốc của hãng, dùng hình khối 3D procedural và tách "Chế độ tên nhân vật mặc định sạch bản quyền" vs "Chế độ cá nhân hóa tên nhân vật lưu ở `localStorage` máy nhà").

Remaining:
- Xây dựng phân hệ / bộ bài học **Toán Lớp 1 Ứng Dụng 3D** cho bé trai thứ hai (đang học Lớp 1, 6–7 tuổi) dựa trên cùng bộ máy `vendor/three.min.js` và `vendor/bg3d-kit.js`.
- Tích hợp thanh chuyển đổi tên nhân vật (`localStorage` Character Personalization Switcher) lên giao diện để phụ huynh chuyển đổi 1 chạm giữa chế độ quay YouTube/GitHub và chế độ học ở nhà.

Urgency: high (phụ huynh đang trực tiếp cho hai con học và chuẩn bị quay video chia sẻ phương pháp).

## Scope and guardrails
Workspace: `/Users/leekuan/toan-4-ung-dung` (hoặc tạo thư mục anh em `/Users/leekuan/toan-1-ung-dung` dùng chung `vendor/three.min.js`, `vendor/bg3d-kit.js`, `vendor/bg3d-kit.css`).

In scope:
- Phát triển các bài học 3D WebGL tương tác toàn màn hình cho chương trình **Toán Lớp 1** và **Toán Lớp 4** (NXB Giáo dục Việt Nam - Chương trình GDPT 2018).
- Mở rộng thư viện mô hình 3D procedural trong `vendor/bg3d-kit.js`.
- Tích hợp hệ thống đổi tên nhân vật cá nhân hóa (`localStorage`) và đọc giọng nói tiếng Việt (`window.speechSynthesis`) cho bé Lớp 1 chưa đọc thông viết thạo.

Out of scope:
- Tuyệt đối KHÔNG làm bài giảng dạng thẻ văn bản 2D hay hình vẽ `<svg>` 2D tĩnh (người dùng đã phản hồi rõ: dạng 2D không đủ sinh động so với `nclamvn/bai-giang`).
- Không sử dụng các framework cần bước build phức tạp (Webpack/Vite/React) nếu làm mất khả năng mở trực tiếp file `.html` bằng nhấp đúp chuột.

Constraints:
- **100% chạy được cả qua `file://` (nhấp đúp trong Finder) lẫn `http://localhost`**: Bắt buộc nhúng `three.min.js` và `bg3d-kit.js` qua thẻ `<script src="...">` truyền thống, KHÔNG dùng `<script type="module">` vì trình duyệt chặn CORS khi mở `file://`.
- **Mỗi bài học phải có Chế độ "Thử Phá 3D" (Break Mode)**: Cho phép trẻ kéo thông số hoặc lắp ráp sai quy luật để nhìn thấy hậu quả vật lý 3D ngay trên màn hình (ví dụ: tên lửa lắp ngược bị đổ nhào, bánh xe hình vuông làm ô tô 3D nhảy cà tưng không chạy được, bắn pháo góc 90° rơi trúng đầu mình).
- **An toàn bản quyền YouTube / GitHub**: Không bao giờ nhúng nhạc nền OST anime, ảnh cắt từ phim hay model 3D rip từ game thương mại. Mọi mô hình 3D đều dựng bằng hình khối cơ bản (`SphereGeometry`, `CylinderGeometry`, `BoxGeometry`, `ConeGeometry`).

Safety boundaries:
- Không xóa hoặc làm hỏng 5 bài 3D Lớp 4 đã kiểm thử chạy tốt.
- Luôn chạy `python3 /Users/leekuan/toan-4-ung-dung/smoke_check.py` và `node --check` sau mỗi lần chỉnh sửa mã JavaScript.

## Current state
Branch: Not captured in this session (workspace is not a Git repository)
HEAD: Not captured in this session
Working tree: clean non-git directory at `/Users/leekuan/toan-4-ung-dung`
Changed files:
- `/Users/leekuan/toan-4-ung-dung/index.html` (Cổng chính có sân khấu 3D tàu Thousand Sunny + danh mục 5 bài 3D + trình tạo lệnh AI cho Bố)
- `/Users/leekuan/toan-4-ung-dung/BRIEF.md` (Đặc tả thiết kế chuẩn học từ `nclamvn/bai-giang`)
- `/Users/leekuan/toan-4-ung-dung/PROMPT-MAU.md` (Mẫu prompt tạo bài mới)
- `/Users/leekuan/toan-4-ung-dung/README.md` (Tài liệu hướng dẫn)
- `/Users/leekuan/toan-4-ung-dung/smoke_check.py` (Công cụ kiểm tra tự động cú pháp JS của mọi trang HTML)
- `/Users/leekuan/toan-4-ung-dung/vendor/three.min.js` (Three.js r128 UMD bản lưu cục bộ 589 KB)
- `/Users/leekuan/toan-4-ung-dung/vendor/bg3d-kit.css` (Hệ giao diện kính lỏng Liquid Glass & nhãn 3D nổi)
- `/Users/leekuan/toan-4-ung-dung/vendor/bg3d-kit.js` (Lõi điều khiển 3D, Camera Orbit/FlyTo, Raycasting Soi chi tiết, Nhãn 3D, và Thư viện Model 3D procedural)
- `/Users/leekuan/toan-4-ung-dung/bai-24-giao-hoan-ket-hop/index.html` (3D Bài 24 Lớp 4: Đội xe tải Lego 3D & Lắp ráp/Phóng tên lửa 3 tầng 3D)
- `/Users/leekuan/toan-4-ung-dung/bai-25-tong-hieu-onepiece/index.html` (3D Bài 25 Lớp 4: Luffy, Zoro & Nami cắt/ghép cột kho báu vàng 3D trên tàu Thousand Sunny)
- `/Users/leekuan/toan-4-ung-dung/hinh-hoc-san-bong-lego/index.html` (3D Hình học Lớp 4: Tách rời hàng rào Chu vi 3D & mặt cỏ Diện tích 3D, chuyền bóng tam giác 3D)
- `/Users/leekuan/toan-4-ung-dung/onepiece-goc-va-duong-thang/index.html` (3D Góc & Đường thẳng Lớp 4: Đại pháo Gaon Cannon 3D bắn đường đạn parabol qua biển & Cột buồm/Ray trượt của Franky)
- `/Users/leekuan/toan-4-ung-dung/onepiece-trung-binh-cong-thong-ke/index.html` (3D Thống kê & Rút về đơn vị Lớp 4: Sanji san bằng 4 cột đùi thịt 3D về mặt phẳng Lazer Vàng & Kệ thùng Cola)
Untracked files: none
Intentional local modifications: yes

## Decisions and rationale

| Decision | Rationale | Alternative rejected | Reference |
| :--- | :--- | :--- | :--- |
| Dùng **Three.js 3D WebGL toàn màn hình (`100vw × 100vh`)** thay vì trang bài tập 2D có chèn hình SVG | Trẻ em bị cuốn hút mạnh bởi không gian 3D có chiều sâu, xoay được 360°, bấm vào vật thể 3D camera tự bay tới ("Soi chi tiết") và tách rời bộ phận ("Tách rời 3D") giống `nclamvn/bai-giang`. | Các trang HTML cuộn dọc với biểu đồ SVG 2D (bị người dùng đánh giá là quá phẳng, thiếu sinh động). | `vendor/bg3d-kit.js`, `vendor/bg3d-kit.css` |
| Nhúng `vendor/three.min.js` (UMD global `THREE`) qua thẻ `<script>` thường | Cho phép mở trực tiếp qua giao thức `file://` khi nhấp đúp trong Finder hoặc gửi qua AirDrop sang iPad mà không cần bật HTTP server. | ES Modules (`import * from 'three'`) — bị trình duyệt chặn lỗi CORS trên `file://`. | `vendor/three.min.js` |
| Luôn thiết kế **Chế độ "Thử Phá 3D" (Break Mode)** trong mỗi bài học | Học sinh chỉ thực sự hiểu "Toán ứng dụng" khi thấy hậu quả vật lý của việc áp dụng sai toán học (lắp ngược tên lửa, chia đôi trước khi trừ hiệu, bắn góc 90° rơi trúng đầu). | Chỉ cho phép kéo thanh trượt trong vùng đúng (chỉ rèn tính toán, không rèn tư duy phản biện). | `BRIEF.md` |
| Dựng mô hình 3D nhân vật & đồ vật bằng **Procedural Geometry** + tách lớp tên nhân vật qua `localStorage` | Triệt tiêu rủi ro bị bot quét bản quyền (DMCA / Content ID của Toei, Shueisha, LEGO) khi phụ huynh quay YouTube hoặc mở repo GitHub công khai, trong khi ở máy nhà bé vẫn học với đúng tên Luffy, Zoro. | Chỉ gắn dòng chữ Disclaimer (không có giá trị miễn trừ pháp lý nếu mã nguồn chứa tài nguyên/nhãn hiệu độc quyền). | Thảo luận pháp lý trong phiên |

## Blueprint Thiết Kế Cho Bé Trai Lớp 1 (6–7 Tuổi · SGK Toán 1 GDPT 2018)

Khi Agent kế nhiệm xây dựng bài học 3D cho **bé trai Lớp 1**, cần áp dụng **5 khác biệt cốt lõi về tâm sinh lý lứa tuổi 6–7 tuổi** so với anh trai Lớp 4:

1. **Khác biệt về Giao diện & Tương tác cho Lớp 1 (6 tuổi)**:
   - **Ít chữ tối đa + Có nút Phát Giọng Đọc Tiếng Việt (`🔊 Đọc câu hỏi`)**: Bé lớp 1 mới học ghép vần, chưa đọc nhanh được đoạn chữ dài. Sử dụng Web Speech API (`window.speechSynthesis.speak(new SpeechSynthesisUtterance(text))` với `lang = 'vi-VN'`) để khi bé bấm vào nhân vật 3D hay chuyển bước, máy tự đọc to lời thoại!
   - **Chạm trực tiếp vào vật thể 3D để Đếm & Tách/Gộp (Direct 3D Manipulation)**: Thay vì nhiều thanh trượt phức tạp, cho bé **bấm trực tiếp vào từng khối Lego 3D, từng chiếc xe 3D, từng quả táo/đùi thịt 3D** trên màn hình để vật thể nhảy lên kèm âm thanh đếm `"Một! Hai! Ba!..."` (có thể tạo tiếng "ting!" vui tai bằng `AudioContext`).
   - **Hiển thị Số & Phép tính cỡ cực lớn (`32px–48px`)**: Luôn hiển thị song song **[Vật thể 3D trên sân khấu]** ↔ **[Chấm tròn / Khối vuông 10 ô (Ten-Frame)]** ↔ **[Phép tính số `3 + 4 = 7`]**.

2. **5 Chuyên đề Toán Lớp 1 Ứng Dụng 3D hấp dẫn nhất cho bé trai (One Piece / Lego / Siêu xe / Tên lửa)**:
   - **Bài Lớp 1 #1 — Tách - Gộp Số Trong Phạm Vi 10 (`lop1-tach-gop-kho-bau-3d`)**:
     - *Kiến thức SGK Toán 1*: Cấu tạo số trong phạm vi 10 (Ví dụ: `7 gồm 3 và 4`, `10 gồm 6 và 4` — nền tảng để cộng trừ qua 10).
     - *Mô phỏng 3D*: **Luffy & Chopper Chia Đùi Thịt / Lắp Tháp Gạch Lego 3D**. Có 1 thanh gồm `7` khối gạch Lego 3D gắn liền nhau. Bé bấm vào vị trí bất kỳ để **chém/tách thanh Lego 3D thành 2 phần bay sang 2 đĩa** (`3` và `4`, hoặc `5` và `2`, hoặc `6` và `1`).
     - *Thử phá 3D*: Thử xếp `5` khối bên trái và `4` khối bên phải vào chiếc hộp chuẩn `10` ngăn $\rightarrow$ Vẫn còn trống `1` ngăn (đèn báo thiếu 1 khối mới tròn 10!).
   - **Bài Lớp 1 #2 — Phép Cộng & Phép Trừ Qua Mô Hình Động (`lop1-cong-tru-gara-xe-3d`)**:
     - *Kiến thức SGK Toán 1*: Ý nghĩa thực tế của Phép cộng (Thêm vào / Gộp lại) và Phép trừ (Bớt đi / Bay đi) trong phạm vi 10, 20.
     - *Mô phỏng 3D*: **Bãi Đỗ Siêu Xe Đua & Bệ Phóng Tên Lửa Nhí 3D**. Ban đầu trong gara 3D có `6` chiếc xe đua 3D. Bé bấm nút `➕ Cho thêm 3 xe chạy vào` $\rightarrow$ 3 chiếc xe 3D nổ máy chạy từ đường lớn vào đỗ cạnh nhau (`6 + 3 = 9`). Bấm nút `➖ Cho 4 xe xuất phát` $\rightarrow$ 4 chiếc xe 3D phóng vút đi (`9 - 4 = 5`).
     - *Thử phá 3D*: Trong bãi chỉ còn `3` chiếc xe, nhưng bé bấm lệnh `➖ Xuất phát 5 xe! (3 - 5)` $\rightarrow$ 3 chiếc xe chạy đi hết, còi báo động kêu vang vì **thiếu mất 2 chiếc xe nữa** (giúp bé hiểu vì sao ở Lớp 1 số bị trừ phải lớn hơn hoặc bằng số trừ!).
   - **Bài Lớp 1 #3 — Hình Học Phẳng & Khối 3D: Tại Sao Bánh Xe Phải Tròn? (`lop1-hinh-hoc-xuong-xe-3d`)**:
     - *Kiến thức SGK Toán 1*: Nhận biết Hình vuông, Hình tròn, Hình tam giác, Hình chữ nhật; Khối lập phương và Khối hộp chữ nhật.
     - *Mô phỏng 3D & Thử phá cực vui*: **Xưởng Lắp Xe Của Kỹ Sư Franky**. Cho bé chọn lắp 3 loại bánh xe 3D vào chiếc ô tô tải:
       - Lắp **Bánh xe Hình Vuông (Khối lập phương)** hoặc **Hình Tam Giác** rồi bấm **"🚗 Chạy thử!"** $\rightarrow$ Chiếc xe 3D nảy tưng tưng, kẹt cứng trên mặt đường!
       - Đổi sang **Bánh xe Hình Tròn (Khối trụ tròn)** $\rightarrow$ Xe lướt đi êm ru! Còn thùng hàng phía sau dùng **Khối lập phương / Khối hộp chữ nhật** để xếp chồng lên nhau mà không bị lăn rơi!
   - **Bài Lớp 1 #4 — Đo Độ Dài Bằng Xăng-ti-mét (`cm`) & Bắc Cầu 3D (`lop1-do-do-dai-bac-cau-3d`)**:
     - *Kiến thức SGK Toán 1*: Dài hơn, ngắn hơn; đơn vị đo độ dài `cm` và cách đặt thước đo từ vạch số `0`.
     - *Mô phỏng 3D*: **Bắc Cầu Gỗ Qua Khe Vực Tìm Kho Báu**. Khe vực giữa 2 hòn đảo 3D rộng `8 cm`.
     - *Thử phá 3D*:
       - Bẫy 1: Chọn tấm ván dài `6 cm` (< `8 cm`) $\rightarrow$ Bắc không tới bờ bên kia, tấm ván rơi tõm xuống biển 3D!
       - Bẫy 2: Đặt thước kẻ 3D đo tấm ván nhưng **đặt lệch từ vạch số `2`** thay vì vạch số `0` (nhìn vạch cuối chỉ số `8` tưởng dài `8 cm`, nhưng thực ra chỉ dài `8 - 2 = 6 cm`!) $\rightarrow$ Giúp bé Lớp 1 nhớ mãi quy tắc **"Đặt thước từ vạch số 0"**!
   - **Bài Lớp 1 #5 — Xem Đồng Hồ Giờ Đúng & Bầu Trời Ngày/Đêm 3D (`lop1-dong-ho-ngay-dem-3d`)**:
     - *Kiến thức SGK Toán 1*: Xem giờ đúng trên đồng hồ kim (kim dài chỉ số 12, kim ngắn chỉ giờ).
     - *Mô phỏng 3D*: Một chiếc đồng hồ 3D lớn trên boong tàu. Khi bé kéo kim ngắn từ `6 giờ sáng` $\rightarrow$ `12 giờ trưa` $\rightarrow$ `6 giờ chiều` $\rightarrow$ `9 giờ tối`, **Mặt Trời và Mặt Trăng 3D trên bầu trời xoay theo**, đổi màu ánh sáng toàn cảnh từ nắng sớm sang trưa rực rỡ rồi sang đêm sao lấp lánh (lúc Luffy đi ngủ)!

## Work performed
- Đã kiểm tra cấu trúc repo tham chiếu `nclamvn/bai-giang` (`README.md`, `tools/robotics/BRIEF.md`, `docs/he-thiet-ke.md`).
- Đã tải và lưu trữ cục bộ `three.min.js` (r128) tại `/Users/leekuan/toan-4-ung-dung/vendor/three.min.js`.
- Đã xây dựng bộ khung engine 3D `/Users/leekuan/toan-4-ung-dung/vendor/bg3d-kit.js` và `/Users/leekuan/toan-4-ung-dung/vendor/bg3d-kit.css`.
- Đã dựng và nâng cấp toàn bộ 5 bài học Toán 4 cùng trang chủ `index.html` lên 3D WebGL toàn màn hình.
- Đã viết và chạy kiểm thử `python3 /Users/leekuan/toan-4-ung-dung/smoke_check.py` xác nhận toàn bộ các trang hợp lệ.
- 0 redactions applied.

## Verification

| Check | Command | Outcome | When |
| :--- | :--- | :--- | :--- |
| Kiểm tra cú pháp bộ máy 3D `bg3d-kit.js` | `node --check /Users/leekuan/toan-4-ung-dung/vendor/bg3d-kit.js` | Pass (exit 0) | 2026-11-18T00:34:53+07:00 |
| Kiểm tra cú pháp JS toàn bộ 6 trang HTML (`index.html` + 5 bài 3D) | `python3 /Users/leekuan/toan-4-ung-dung/smoke_check.py` | Pass (`[OK]` trên cả 6 trang HTML) | 2026-11-18T00:34:53+07:00 |
| Kiểm tra trạng thái Git của thư mục dự án | `git -C /Users/leekuan/toan-4-ung-dung rev-parse --is-inside-work-tree` | Không phải kho Git (`not-a-git-repo`) | 2026-11-19T19:29:43+07:00 |

Not run:
- Kiểm thử E2E bằng trình duyệt tự động Playwright: chưa chạy vì các trang được thiết kế chạy trực tiếp trên trình duyệt máy người dùng qua `file://` hoặc `http.server`.

## Open risks and blockers
- Type: question. Owner: user. Impact: Cần xác nhận với phụ huynh xem bé trai Lớp 1 hiện đang học đến bài nào trên lớp (ví dụ: Tách-gộp số trong phạm vi 10, Cộng trừ phạm vi 10, hay Hình phẳng & Khối hộp/Khối lập phương) và bé Lớp 1 thích nhân vật nào nhất (Luffy/One Piece giống anh, hay Siêu xe, Khủng long, Doraemon, Đội chó cứu hộ Paw Patrol...).
- Type: risk. Owner: agent. Impact: Nếu phụ huynh muốn đưa kho code lên GitHub công khai kèm video YouTube, cần bật cơ chế đổi tên nhân vật qua `localStorage` để mã nguồn mặc định không chứa từ khóa thương hiệu độc quyền (`One Piece`, `Luffy`, `Zoro`, `LEGO`).

## Exact next actions
1. **First safe step** — Đọc `/Users/leekuan/toan-4-ung-dung/vendor/bg3d-kit.js`, `/Users/leekuan/toan-4-ung-dung/BRIEF.md`, và chạy `python3 /Users/leekuan/toan-4-ung-dung/smoke_check.py` để xác nhận môi trường 3D hiện tại hoạt động tốt.
2. Hỏi nhanh phụ huynh 2 câu ngắn gọn cho bé trai Lớp 1:
   - Hiện trên lớp bé Lớp 1 đang học tới phần nào (Đếm & Tách-gộp số phạm vi 10 / Cộng trừ phạm vi 10 / Hình khối vuông-tròn-tam giác / Đo độ dài `cm`)?
   - Bé Lớp 1 thích nhân vật / đồ chơi gì nhất (One Piece theo anh hai, hay Xe cứu hỏa, Khủng long, Robot, Lego)?
3. Bổ sung tiện ích âm thanh đếm số (`AudioContext` + `window.speechSynthesis` tiếng Việt) vào `vendor/bg3d-kit.js` để phục vụ trẻ 6 tuổi chưa đọc nhanh được chữ.
4. Dựng ngay các bài học 3D WebGL toàn màn hình cho bé Lớp 1 theo **Blueprint Thiết Kế Cho Bé Trai Lớp 1** ở trên (bắt đầu từ bài *Xưởng Xe 3D: Tại sao bánh xe phải hình tròn?* và *Tách - Gộp Khối Gạch/Kho Báu 3D phạm vi 10*).
5. (Tùy chọn khi phụ huynh chuẩn bị đăng GitHub/YouTube) Thêm bộ chuyển đổi tên nhân vật (`localStorage` Character Alias Switcher) vào `vendor/bg3d-kit.js` và trang chủ `index.html`.

## Source pointers
- `/Users/leekuan/toan-4-ung-dung/index.html`
- `/Users/leekuan/toan-4-ung-dung/BRIEF.md`
- `/Users/leekuan/toan-4-ung-dung/PROMPT-MAU.md`
- `/Users/leekuan/toan-4-ung-dung/README.md`
- `/Users/leekuan/toan-4-ung-dung/smoke_check.py`
- `/Users/leekuan/toan-4-ung-dung/vendor/three.min.js`
- `/Users/leekuan/toan-4-ung-dung/vendor/bg3d-kit.js`
- `/Users/leekuan/toan-4-ung-dung/vendor/bg3d-kit.css`
- `/Users/leekuan/toan-4-ung-dung/bai-24-giao-hoan-ket-hop/index.html`
- `/Users/leekuan/toan-4-ung-dung/bai-25-tong-hieu-onepiece/index.html`
- `/Users/leekuan/toan-4-ung-dung/hinh-hoc-san-bong-lego/index.html`
- `/Users/leekuan/toan-4-ung-dung/onepiece-goc-va-duong-thang/index.html`
- `/Users/leekuan/toan-4-ung-dung/onepiece-trung-binh-cong-thong-ke/index.html`
- `https://github.com/nclamvn/bai-giang`

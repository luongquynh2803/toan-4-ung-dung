export const story = [
  {
    clip: 'story-1',
    title: 'Cơn Bão Số 0 của Trùm Imu',
    caption: 'Trùm Imu tắt Hải Đăng Mặt Trời và chia cắt các anh hùng.',
  },
  {
    clip: 'story-2',
    title: 'Hạm Đội Luffy Lên Đường',
    caption: 'Giải cứu Mario, Sanji, Zoro, Pikachu và Franky!',
  },
  {
    clip: 'story-3',
    title: 'Đảo Nấm Mưa Bão',
    caption: 'Mario đang chờ bên kia Cầu Ống Xanh bị gãy!',
  },
];

export const lines = {
  'story-1': 'Chào con! Tớ là Rô-bốt Toán Một. Đêm qua, Trùm Bóng Đêm Imu tung Lốc Xoáy Số Không, dập tắt Hải Đăng Mặt Trời và chia cắt các anh hùng trên năm hòn đảo!',
  'story-2': 'Con sẽ hóa thân thành thuyền trưởng Luffy! Mình hãy giải toán để cứu Mario, Sanji, Zoro, Pikachu và Franky cùng hợp sức đánh bại Imu nhé!',
  'story-3': 'Nhìn kìa! Đảo Nấm ngay phía trước. Mario đang vẫy tay bên kia cây cầu thiếu ván. Mình sửa cầu trước nào!',

  bridge: 'Cầu Ống Xanh bị thiếu mấy tấm ván. Con chạm ô trống hoặc kéo ván gỗ lắp cho đủ để cứu Mario nhé!',
  'bridge-hint': 'Con chạm vào ô trống sáng vàng, hoặc kéo tấm ván đặt vào đó nhé.',
  'bridge-done': 'Tuyệt vời! Cầu đã nối liền rồi! Mario vẫy tay cảm ơn con đấy!',

  gear: 'Chào mừng tới Xưởng Bảo Vật! Con chọn một món đi theo suốt hành trình nhé: Kính Soi Nami tìm rương ẩn, hoặc Găng Cao Su Luffy nhân đôi xu vàng!',
  compass: 'Con chạm Kính Soi để quét bụi cây tìm Rương Ngọc Bí Mật nhé!',
  glove: 'Con dùng Găng Cao Su kéo chiếc giỏ báu vật qua hàng rào nhé!',
  bonus: 'Tìm thấy Ngọc Ánh Sáng rồi! Bảo vật này sẽ đồng hành cùng Luffy suốt cả năm hòn đảo!',

  missing: 'Khay gạch vàng của Mario còn thiếu mấy khối. Con chạm ô trống hoặc bấm Thêm một gạch cho vừa khít nhé!',
  'missing-prompt': 'Đầy khít rồi! Con vừa thêm mấy khối gạch? Hoặc bấm Thử bỏ dư để xem chuyện gì xảy ra nhé!',
  'break-overflow': 'Ôi không! Khay đầy rồi nên viên gạch thừa bị bật văng ra ngoài! Con chọn đúng số gạch vừa thêm nhé.',

  swap: 'Hai nhóm gạch trên bàn xoay của Mario. Con chạm vào nút xoay giữa bàn nhé!',
  'swap-prompt': 'Hai nhóm đã đổi chỗ cho nhau. Tổng cộng có tất cả mấy khối gạch?',

  'boss-zero': 'Cẩn thận! Ảo ảnh Trùm Imu xuất hiện với Bẫy Số Không! Con đổ giỏ rỗng của Imu vào giỏ có quả cầu xem có thêm quả nào không nhé!',
  'boss-zero-prompt': 'Giỏ rỗng có không quả. Gộp lại có tất cả mấy quả cầu?',
  'boss-zero-hit': 'Trúng rồi! Khiên thứ nhất của Imu vỡ tan! Giờ coi chừng bẫy dấu cộng nhé: nhìn thật kỹ dấu cộng ở giữa và chọn kết quả đúng!',
  'break-zero': 'Suýt dính bẫy Imu! Giỏ rỗng không làm mất quả nào hết, các quả cầu vẫn còn nguyên đó con!',
  'break-plus': 'Coi chừng bẫy Imu! Đây là dấu cộng, mình thêm vào chứ không trừ bớt đâu nhé!',
  'recruit-mario': 'Hoan hô! Mario tung cú nhảy húc gạch vàng đánh tan ảo ảnh Imu! Mario đã gia nhập đội hình của Luffy!',

  meals: 'Chào mừng tới Vịnh Bếp Lửa! Các bạn đang đói bụng chờ ăn. Con mang bốn đùi thịt đặt vào các đĩa nhé!',
  'meals-prompt': 'Còn thiếu mấy đùi thịt? Con đếm số đĩa trống nhé!',

  apples: 'Khủng Long T-Rex giúp Nami hái táo. Con kéo hoặc chạm đúng số táo cần hái bỏ vào giỏ nhé!',
  'apples-prompt': 'Đã hái đủ rồi! Trên cây còn lại mấy quả táo?',
  'break-overpick': 'Khủng Long lắc đầu kìa! Đủ số táo cần hái rồi, con đếm số quả còn trên cây nhé!',

  candles: 'Bánh kem sinh nhật tám ngọn nến của Sanji! Trước hết, con bấm Giữ nguyên để xem tám trừ không nhé!',
  'candles-prompt-1': 'Không thổi cây nào nên vẫn còn tám! Giờ con chạm thổi tắt hết tám cây nến nào!',
  'candles-prompt-2': 'Tắt hết sạch rồi! Còn mấy cây nến đang cháy?',
  'candles-prompt-3': 'Nâng cấp thử thách hai đợt! Bánh có sáu nến. Đợt một con thổi một cây, đợt hai thổi thêm hai cây nhé!',
  'candles-prompt-3b': 'Sáu bớt một còn năm. Giờ con thổi tiếp hai cây nến nữa nào!',
  'candles-prompt-3c': 'Giỏi lắm! Sáu trừ một rồi trừ hai, trên bánh còn lại mấy cây nến?',

  supplies: 'Kho hàng bếp lửa đang cần xếp thêm kiện. Con chạm vào các chỗ trống để xếp thêm kiện cam nhé!',
  'supplies-prompt-1': 'Đủ hàng rồi! Giờ con gửi đúng các kiện màu cam xuống bến tàu nhé!',
  'supplies-prompt-2': 'Đã gửi đi rồi! Trong kho còn lại mấy kiện màu xanh?',
  'recruit-sanji': 'Đỉnh quá! Sanji tung cú đá Chân Lửa ăn mừng và gia nhập đội hình! Lên đường sang Đảo Kiếm Sĩ nào!',

  rocket: 'Chào mừng tới Đấu Trường Wano! Tên lửa cần gộp ba nhóm năng lượng. Con chạm từng nhóm để ghép lên nhé!',
  'rocket-prompt': 'Cả ba nhóm đã ghép xong! Tên lửa có tất cả mấy viên năng lượng?',

  shapes: 'Cổng đền Wano có khung hình chữ nhật. Con chọn hoặc kéo tấm kính vừa khít vào khung nhé! Thử lắp hình nghiêng xem chuyện gì xảy ra!',
  'shapes-prompt': 'Tuyệt vời! Cánh cổng thứ hai cần Hình Vuông, dù nó xoay nghiêng bốn lăm độ nhé!',
  'break-shape': 'Gió bão thổi lùa qua khe hở rồi! Hình đó có cạnh nghiêng, không khớp bốn góc vuông đâu con!',

  equation: 'Biển hiệu chín trừ tám bằng chín bị sai rồi! Con nhấc một que tính để sửa thành phép tính đúng nhé!',
  'equation-hint': 'Nhìn số tám ở giữa nhé! Chín trừ mấy vẫn bằng chín?',

  squares: 'Lưới mười hai que tính đang có năm hình vuông. Con rút đúng hai que để chỉ còn lại đúng hai hình vuông nhé!',
  'squares-hint': 'Con có thể chạm lại que vừa rút để đặt lại. Nhìn các ô sáng xanh còn nguyên nhé!',
  'recruit-zoro': 'Quá siêu! Zoro tung tuyệt chiêu Tam Kiếm Phái chém tan mây mù và gia nhập đội hình!',

  cubes: 'Chào mừng tới Xưởng Sấm Sét! Tháp cam cao hơn có nhiều khối hơn tháp tím không? Con bấm Tách rời Ba Đê để kiểm tra nhé!',
  'cubes-prompt': 'Con chạm từng khối để in số đếm một, hai, ba lên mặt khối, rồi chọn xem hai bên có bằng nhau không nhé!',

  dice: 'Viên xúc xắc khổng lồ của Pikachu! Con nhìn kỹ Mặt Trên có mấy chấm rồi chọn số nhé!',
  'dice-prompt-1': 'Đúng rồi! Giờ nhìn sang Mặt Trước của xúc xắc xem có mấy chấm nhé!',
  'dice-prompt-2': 'Xuất sắc! Cuối cùng, Mặt Bên Phải có mấy chấm?',
  'recruit-pikachu': 'Pika! Pikachu phóng điện một trăm ngàn vôn nạp đầy năng lượng và gia nhập đội hình!',

  row: 'Đội thủy thủ của Franky đang xếp hàng! Con chạm từng bạn để nghe. Việt đeo khăn vàng. Đếm các bạn nam từ trái sang phải, Việt là bạn thứ mấy?',
  'row-boy': 'Chào bạn! Tớ là bạn nam.',
  'row-girl': 'Chào bạn! Tớ là bạn nữ.',
  'row-viet': 'Tớ là Việt! Tớ là bạn nam đeo khăn vàng!',
  'row-hint': 'Con bấm nút Chỉ bạn nam để tách hàng cho dễ đếm nhé!',
  'recruit-franky': 'Su-pơ! Franky bắn tia La-de mở cầu tới Pháo Đài Hải Đăng Mặt Trời! Cả đội sẵn sàng đánh Trùm Imu!',

  'boss-imu': 'Đại chiến Trùm Imu bắt đầu! Phá lớp khiên thứ nhất bằng cách chọn dấu lớn hơn, bằng hoặc bé hơn thật chính xác nhé!',
  'boss-imu-phase1': 'Mario và Sanji đã phá tan khiên một! Khiên hai là câu đố hình ẩn: Hình tròn cộng hình tròn bằng mười. Vậy hình tròn bằng mấy?',
  'boss-imu-phase1b': 'Chuẩn luôn, hình tròn bằng năm! Vậy tám trừ năm bằng hình tam giác là mấy?',
  'boss-imu-phase2': 'Zoro và Pikachu phá vỡ khiên hai! Bước cuối cùng: chia sáu viên ngọc lên Hải Đăng và bốn viên ra Bến Tàu để Luffy thức tỉnh Gear Năm!',
  'boss-imu-hint': 'Con chạm hoặc kéo từng viên Ngọc Mặt Trời vào Hải Đăng và Bến Tàu nhé!',

  retry: 'Thử lại nhé con! Nhìn kỹ các đồ vật ngay trước mặt nào!',
  done: 'Xuất sắc quá! Cả đội đi tiếp nào!',
  end: 'Cú Đấm Mặt Trời Luffy Gear Năm đã đánh tan cơn bão của Trùm Imu! Năm hòn đảo bừng sáng, tàu Thousand Sunny cập bến rồi! Lễ hội bắt đầu thôi!',
  resume: 'Chào mừng thuyền trưởng Luffy quay lại! Cả đội đang chờ con đi tiếp đấy!',
};

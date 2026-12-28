# Cream Constitution

Cream là website tự học C++ bằng tiếng Việt cho người mới, đặc biệt cho người đã biết
Python. Hiến chương này ghi lại những điều chủ dự án đã quyết định, để mọi thay đổi sau
này, dù do người hay Claude làm, đều giữ đúng tinh thần đó.

## Core Principles

### I. Kem và đen dẫn dắt, không nâu, không cam

- Màu chủ đạo MUST là kem và đen: nền kem, chữ đen, nút và mục đang chọn màu đen.
  Chế độ tối MUST là cùng ý tưởng đó vào ban đêm: nền gần đen, chữ kem.
- Màu dịu hài hòa (hồng phấn, xanh lá xám, xanh sương, tím oải hương, xanh mòng két,
  xám xanh) MAY dùng, nhưng chỉ để phân biệt các bài và các phần của ví dụ.
- Vàng MUST chỉ dùng cho Python, để người học nhận ra ngay đâu là code Python.
- Màu nâu, màu cam, và bảng cầu vồng chuẩn MUST NOT xuất hiện ở bất kỳ đâu, kể cả
  trong tô màu cú pháp, viền, bóng hay chế độ tối. Kiểm tra được bằng cách quét màu đã
  tính của mọi phần tử: không màu nào có sắc độ 10°–40° với độ bão hòa đáng kể.
- Đỏ dịu MAY dùng cho "Sai", xanh lá dịu cho "Đúng".

Lý do: chủ dự án đã nhiều lần bỏ màu nâu, màu cam và bảng cầu vồng lòe loẹt. Bảng màu
hiện tại là bảng họ đã chấp nhận.

### II. Giữ hiệu ứng, nhưng nhẹ trên điện thoại

- Các hiệu ứng đang có MUST được giữ. Không được bỏ hay làm nhạt hiệu ứng khi chủ dự
  án chưa yêu cầu, kể cả khi đang làm việc "tối giản giao diện".
- Chữ bay xuống MUST chỉ bay một lần rồi đứng yên, và chỉ dùng ở phần giới thiệu hoặc
  ví dụ. Mọi trang có hiệu ứng này MUST được tính, kể cả Chuẩn bị và Luyện tập.
- Hiệu ứng MUST nhẹ trên điện thoại:
  - không làm mờ (`blur`) hay đổ bóng phát sáng (`drop-shadow`) trên phần tử đang chuyển động;
  - không làm mờ nền phía sau (`backdrop-filter`) và không hòa trộn màu (`mix-blend-mode`)
    trên màn hình chạm;
  - không có phần tử `position:fixed` được dời theo từng lần cuộn: phần tử bay theo cuộn
    MUST đặt theo tọa độ trang;
  - chỉ tạo chuyển động bằng `transform` và `opacity`;
  - hiệu ứng chạy vòng MUST tạm dừng khi đã khuất màn hình.
- Khi máy bật chế độ giảm chuyển động (`prefers-reduced-motion`), hiệu ứng MUST tắt
  hoặc thay bằng trạng thái cuối, và nội dung vẫn hiện đủ.

Lý do: chủ dự án phản đối khi hiệu ứng bị bỏ quá phạm vi, nhưng cũng đã gặp cảnh trang
giật trên iPhone. Trang cần giữ được cả hai điều đó.

### III. Làm đúng phạm vi, chủ dự án chọn

- Mỗi thay đổi MUST làm đúng điều được yêu cầu. Thứ gì không được nhắc tới thì MUST giữ
  nguyên.
- Tên, thương hiệu và những lựa chọn thẩm mỹ lớn MUST được đưa ra thành vài phương án để
  chủ dự án chọn. Không được tự chọn rồi báo sau.
- Khi một yêu cầu có thể hiểu theo hai cách khác nhau rõ rệt, MUST hỏi lại trước khi làm.

Lý do: tên "Cream" từng được tự chọn mà không hỏi, và một lần "tối giản" đã bỏ những hiệu
ứng không ai yêu cầu bỏ.

### IV. Mỗi bài dạy đủ và chạy được

- Mỗi bài học MUST có đủ: hình minh họa, so sánh với Python, lỗi hay gặp, câu kiểm tra,
  bài tập có lời giải, và phần chạy code từng dòng với khung Bộ nhớ và Màn hình.
- Mọi code C++ ví dụ và lời giải MUST biên dịch được bằng g++. Kết quả in ra trong phần
  chạy từng dòng MUST khớp với kết quả chạy thật.
- Đáp án trắc nghiệm MUST được trộn thứ tự, để đáp án đúng không đoán được theo vị trí.
- Lời giảng MUST viết bằng tiếng Việt, gần gũi với học sinh, kèm ví dụ đời thường.

Lý do: người học là một bạn mới bắt đầu. Một ví dụ không chạy được làm bạn ấy mất niềm
tin vào cả bài.

### V. Điện thoại trước tiên

- Ở bề ngang 360px, mọi trang MUST không tràn ngang.
- Code MUST NOT gãy giữa câu lệnh. Đoạn code ngắn nằm trong câu chữ MUST nằm trọn trên một
  dòng. Khối code dài MUST cuộn ngang thay vì gãy dòng.
- Nút và mục bấm MUST đủ lớn để bấm bằng ngón tay.
- Mỗi thay đổi về giao diện MUST được thử ở khổ điện thoại và máy tính, cả chế độ sáng
  và tối.
- Lỗi chỉ thấy trên iPhone thật (giật, nhảy hình) MUST được xác nhận bằng video hoặc ảnh
  chụp của chủ dự án trước khi coi là đã hết.

Lý do: link được gửi qua tin nhắn và phần lớn sẽ được mở trên điện thoại. Những lỗi trên
iPhone thật từng lọt qua các lần kiểm tra trên máy giả lập.

### VI. Kiểm chứng rồi mới báo xong

- Trước khi báo xong, MUST chạy bản quét tự động trên mọi trang, ở khổ điện thoại và máy
  tính, sáng và tối. Kết quả phải: không lỗi JavaScript, không tràn ngang, không màu bị cấm.
- MUST thử các chức năng chính: chạy từng dòng tới bước cuối, chấm trắc nghiệm, đếm tiến
  độ, một lượt luyện tập, làm lại câu sai, và ô tìm ở Tra cứu.
- Chỉ được nói "đã đưa lên web" sau khi đã tải trang thật về và thấy nó khớp với bản mới.
  Bản đã đẩy lên GitHub mà chưa thấy trên trang thật thì chưa tính là xong.
- Điều gì chưa kiểm được MUST được nói rõ là chưa kiểm.

Lý do: đã có lần báo xong trong khi chủ dự án vẫn thấy lỗi. Nói đúng những gì đã thật sự
kiểm thì giữ được lòng tin.

### VII. Riêng tư theo mặc định

- Tiến độ học và điểm luyện tập MUST chỉ lưu trên trình duyệt của người học, không gửi đi
  đâu. Trang MUST chạy bình thường khi bộ nhớ trình duyệt trống, hỏng hoặc bị chặn.
- Trang MUST NOT có công cụ theo dõi, quảng cáo hay gọi tới dịch vụ ngoài, trừ Google Fonts.
- Thông tin đăng nhập, mã truy cập và file cài đặt riêng trên máy
  (`.claude/settings.local.json`) MUST NOT được đưa lên repo.

Lý do: người dùng là học sinh và repo này công khai.

## Ràng buộc kỹ thuật

- Toàn bộ trang nằm trong một file `index.html`, viết bằng HTML, CSS và JavaScript thuần.
  Không có bước build và không dùng framework.
- Font chữ lấy từ Google Fonts: Be Vietnam Pro cho chữ, JetBrains Mono cho code. Mỗi font
  MUST có font dự phòng.
- Định tuyến dùng dấu `#` trong đường dẫn (ví dụ `#bai-2`). Đường dẫn cũ đã gửi đi MUST
  tiếp tục hoạt động, hoặc chuyển tới trang tương ứng.
- Trang được đăng bằng GitHub Pages từ nhánh `main` của `aliankarlin/cream`, tại
  https://aliankarlin.github.io/cream/. Thư mục bắt đầu bằng dấu chấm (`.specify/`,
  `.claude/`) không được đưa ra web.
- Bản trên artifact claude.ai MUST giống hệt bản trên web, chỉ khác dòng `<title>`.

## Quy trình làm việc

1. Đọc yêu cầu và xác định phạm vi (nguyên tắc III). Có điểm mơ hồ thì hỏi lại.
2. Sửa trên nhánh làm việc. Trước khi đưa sang `main`, MUST gộp những thay đổi mới hơn
   đang có trên `main`, không được đè mất.
3. Kiểm chứng theo nguyên tắc VI.
4. Đưa lên `main` khi chủ dự án đã đồng ý đưa lên web. Sau đó xác nhận trang thật đã cập
   nhật, và cập nhật artifact cho khớp.
5. Báo lại bằng tiếng Việt, ngắn gọn: đã sửa gì, đã kiểm gì, còn gì chưa kiểm, và cách
   xóa bộ nhớ đệm nếu trình duyệt còn hiện bản cũ.

## Governance

- Hiến chương này đứng trên mọi thói quen hay hướng dẫn khác trong dự án. Khi một kế hoạch
  (`/speckit-plan`) hay danh sách việc (`/speckit-tasks`) mâu thuẫn với hiến chương, hiến
  chương thắng. Muốn làm khác thì phải sửa hiến chương trước.
- Chỉ chủ dự án được thông qua sửa đổi. Mỗi lần sửa MUST ghi lý do và tăng số phiên bản:
  - MAJOR khi bỏ hoặc định nghĩa lại một nguyên tắc;
  - MINOR khi thêm nguyên tắc hoặc mở rộng đáng kể;
  - PATCH khi chỉ sửa câu chữ.
- Mỗi kế hoạch MUST có bước "Kiểm tra theo hiến chương" đối chiếu với bảy nguyên tắc.
  Chỗ nào vi phạm thì MUST ghi rõ lý do và được chủ dự án đồng ý.

**Version**: 1.0.0 | **Ratified**: 2026-12-28 | **Last Amended**: 2026-12-28

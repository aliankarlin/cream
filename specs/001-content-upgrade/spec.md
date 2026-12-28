# Feature Specification: Nâng cấp nội dung và chất lượng Cream

**Feature Branch**: `001-content-upgrade` (làm trên nhánh `main-bkotx9`, đưa sang `main` khi chủ dự án đồng ý)

**Created**: 2026-12-28

**Status**: Draft (đã làm rõ)

**Input**: User description: "Nâng cấp nội dung và chất lượng Cream: (1) rà soát và sửa toàn bộ lỗi còn lại của website (chức năng, hiển thị, nội dung, code ví dụ); (2) thêm các bài học C++ mới nối tiếp lộ trình 10 bài hiện có; (3) làm chi tiết hơn 10 bài học đã có (giải thích sâu hơn, thêm ví dụ, bài tập, câu kiểm tra). Người học là học sinh mới học C++, đã biết chút Python."

## Hiện trạng (để đo trước và sau)

- Lộ trình có trang Chuẩn bị và 10 bài, từ "Chương trình đầu tiên" tới "Tham chiếu và con trỏ".
- Mỗi bài hiện có đúng **2 câu kiểm tra**, **2 lỗi hay gặp**, **1 bài tập**, **1 chương trình chạy từng dòng** (5–18 bước).
- Khu Luyện tập có 34 câu, mỗi bài 2–5 câu.
- Nhiều chỗ trên trang ghi cứng con số "10 bài" (khoảng 7 chỗ, ví dụ "Đã xong 0/10 bài").

## Clarifications

### Session 2026-12-28

- Q: Thêm những bài mới nào? → A: 8 bài, hướng thi học sinh giỏi: mảng 2 chiều, struct, sắp xếp và tìm kiếm, đệ quy, map và set, độ phức tạp thuật toán, mảng cộng dồn, hai con trỏ. (Chọn lại sau hai lần bấm nhầm; thay cho "5 bài".)
- Q: Dùng Sổ tay kiến thức HSG Tin THCS thế nào? → A: Giữ 8 bài trên và thêm các dạng còn thiếu trong sổ tay (chặt nhị phân, số học, xâu nâng cao, quy hoạch động, tham lam, DFS và BFS), thành 14 bài mới (bài 11–24).
- Q: Mỗi bài chi tiết đến mức nào? → A: Mức kỹ: 8 câu kiểm tra, 4 lỗi hay gặp, 4 bài tập, thêm mục "Thử thách" mỗi bài. (Thay cho "mức nhẹ".)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Học không vấp lỗi (Priority: P1)

Bạn học sinh mở Cream trên điện thoại hoặc máy tính, đi qua các bài, bấm chạy từng dòng,
làm kiểm tra và luyện tập. Bạn ấy không gặp chỗ nào hỏng, hiển thị sai, giải thích sai,
hay code ví dụ không chạy được.

**Why this priority**: lỗi làm người mới mất niềm tin vào cả trang. Mọi nội dung mới cũng
phải đứng trên một nền không lỗi.

**Independent Test**: chạy bản rà soát trên mọi trang, ở khổ điện thoại và máy tính, chế độ
sáng và tối. Biên dịch và chạy mọi đoạn code C++ hoàn chỉnh trong trang, rồi so kết quả.

**Acceptance Scenarios**:

1. **Given** bất kỳ trang nào, ở bề ngang 360px trở lên, sáng hoặc tối, **When** trang mở và
   được cuộn hết, **Then** không có lỗi trang, không tràn ngang, không màu bị cấm, mọi phần
   nội dung đều hiện ra.
2. **Given** một đoạn code C++ hoàn chỉnh trong bài hoặc lời giải, **When** biên dịch và chạy
   với dữ liệu mẫu, **Then** chương trình chạy được và in đúng như trang ghi.
3. **Given** phần chạy từng dòng của một bài, **When** bấm tới bước cuối, **Then** Bộ nhớ và
   Màn hình ở mỗi bước khớp với chương trình chạy thật.
4. **Given** một lỗi đã tìm thấy, **When** rà soát xong, **Then** lỗi đó được ghi vào danh
   sách lỗi kèm trạng thái đã sửa, hoặc lý do chưa sửa.

---

### User Story 2 - Hiểu sâu hơn ở các bài đã có (Priority: P2)

Bạn học sinh học một bài cũ và nhận được giải thích kỹ hơn, nhiều ví dụ hơn, nhiều câu
kiểm tra và bài tập hơn, để tự kiểm tra là mình đã thật sự hiểu.

**Why this priority**: 10 bài hiện có là nền của mọi bài sau. Làm chắc nền trước khi xây tiếp.

**Independent Test**: mở từng bài trong 10 bài, đếm các phần và so với mức tối thiểu ở
FR-010 tới FR-014.

**Acceptance Scenarios**:

1. **Given** một bài bất kỳ trong 10 bài, **When** mở bài, **Then** bài có đủ số phần tối thiểu
   ở FR-010 tới FR-014, và mọi phần đã có vẫn còn.
2. **Given** một câu kiểm tra mới, **When** chọn sai, **Then** trang giải thích vì sao sai và
   đáp án đúng là gì.
3. **Given** một bài tập mới, **When** bấm xem lời giải, **Then** lời giải chạy được và có
   giải thích ngắn.

---

### User Story 3 - Học tiếp sau bài 10 (Priority: P3)

Bạn học sinh học xong 10 bài và muốn học tiếp. Lộ trình có thêm bài mới nối tiếp, cùng cấu
trúc và chất lượng với các bài cũ.

**Why this priority**: có giá trị lớn nhưng cần nền ở User Story 1 và 2 trước.

**Independent Test**: mở lộ trình, thấy các bài mới đúng thứ tự, học trọn một bài mới với đủ
các phần của một bài, và tiến độ đếm đúng tổng số bài mới.

**Acceptance Scenarios**:

1. **Given** lộ trình, **When** mở trang Bài học, **Then** các bài mới xuất hiện sau bài 10,
   đúng thứ tự, có thời lượng và mô tả.
2. **Given** một bài mới, **When** mở bài, **Then** bài có đủ các phần như mọi bài khác và đạt
   cùng mức tối thiểu ở FR-010 tới FR-014.
3. **Given** người học đã xong vài bài trước khi cập nhật, **When** cập nhật xong và mở lại
   trang, **Then** tiến độ cũ vẫn còn và tổng số bài hiện đúng con số mới.
4. **Given** khu Luyện tập, **When** chọn chủ đề, **Then** các bài mới có câu luyện tập riêng.

### Edge Cases

- Người học đã lưu tiến độ của 10 bài cũ: tiến độ phải giữ nguyên, và các bài mới hiện là chưa học.
- Đường dẫn cũ đã gửi đi (`#bai-1` … `#bai-10`, `#luyen-tap`, `#tra-cuu`) phải mở đúng bài như trước.
- Điểm cao nhất ở Luyện tập được tính khi số câu thay đổi: giữ điểm cũ, không làm hỏng.
- Bộ nhớ trình duyệt trống, hỏng hoặc bị chặn: trang vẫn chạy.
- Bật giảm chuyển động: nội dung mới vẫn hiện đủ, không phụ thuộc hiệu ứng.
- Code mới dài trên màn hình hẹp: không gãy giữa câu lệnh (hiến chương, nguyên tắc V).
- Bài có chương trình chạy từng dòng dài: thanh điều khiển vẫn dùng được trên điện thoại.

## Requirements *(mandatory)*

### Functional Requirements

**Rà soát và sửa lỗi**

- **FR-001**: Rà soát MUST bao gồm: chức năng (chạy từng dòng, kiểm tra, luyện tập, làm lại câu
  sai, tra cứu, tiến độ, menu, đường dẫn), hiển thị (điện thoại và máy tính, sáng và tối),
  nội dung (đúng kiến thức, chính tả, giọng văn) và code ví dụ.
- **FR-002**: Mọi đoạn code C++ hoàn chỉnh trong trang MUST biên dịch được và cho đúng kết quả
  trang ghi. Đoạn code ngắn minh họa cú pháp, không phải chương trình hoàn chỉnh, MUST đúng cú pháp.
- **FR-003**: Kết quả từng bước ở phần chạy từng dòng MUST khớp với chương trình chạy thật.
- **FR-004**: Mỗi lỗi tìm thấy MUST được ghi lại cùng trạng thái: đã sửa, hoặc chưa sửa kèm lý do.
- **FR-005**: Sửa lỗi MUST NOT thay đổi màu, tên hay hiệu ứng ngoài phạm vi lỗi đó (hiến chương,
  nguyên tắc III).

**Làm chi tiết 10 bài đã có**

- **FR-010**: Mỗi bài MUST có ít nhất 8 câu kiểm tra.
  Mỗi câu có lời giải thích cho cả khi chọn đúng lẫn chọn sai.
- **FR-011**: Mỗi bài MUST có ít nhất 4 bài tập, xếp từ dễ tới khó, mỗi bài có lời giải chạy được.
- **FR-011a**: Mỗi bài MUST có mục "Thử thách": 1 bài khó hơn các bài tập, có gợi ý mở dần và lời giải chạy được.
- **FR-012**: Mỗi bài MUST có ít nhất 4 lỗi hay gặp, mỗi lỗi có code sai, code đúng và lời giải thích.
- **FR-013**: Phần giải thích của mỗi bài MUST sâu hơn hiện tại: thêm ít nhất 1 đoạn giải thích
  mới và ít nhất 1 ví dụ code mới so với bản hiện tại.
- **FR-014**: Khu Luyện tập MUST có ít nhất 5 câu cho mỗi bài.
- **FR-015**: Mọi phần đang có của bài MUST được giữ: hình minh họa, so sánh Python, ví dụ đời
  thường, ý chính, bảng (nếu có), chạy từng dòng.

**Thêm bài mới**

- **FR-020**: Lộ trình MUST có thêm đúng 8 bài mới, nối tiếp sau bài 10, theo thứ tự:
  - Bài 11: Mảng 2 chiều
  - Bài 12: struct
  - Bài 13: Sắp xếp và tìm kiếm
  - Bài 14: Đệ quy
  - Bài 15: map và set
  - Bài 16: Độ phức tạp thuật toán và nền tảng phòng thi (long long, đọc ghi nhanh, file .INP/.OUT)
  - Bài 17: Mảng cộng dồn và hiệu mảng
  - Bài 18: Chặt nhị phân
  - Bài 19: Hai con trỏ và cửa sổ trượt
  - Bài 20: Số học (ước, nguyên tố, sàng, GCD, lũy thừa nhanh)
  - Bài 21: Xâu nâng cao (tách số, đối xứng, đếm xâu con)
  - Bài 22: Quy hoạch động cơ bản
  - Bài 23: Tham lam
  - Bài 24: DFS và BFS

  Tổng lộ trình thành 24 bài, cộng trang Chuẩn bị. Bài 16–24 theo thứ tự độ hay ra trong đề tỉnh
  của Sổ tay kiến thức HSG Tin THCS.
- **FR-020a**: Nội dung bài 15–24 MUST lấy Sổ tay kiến thức HSG Tin THCS của chủ dự án làm tư
  liệu chính: ý tưởng, dấu hiệu nhận ra, ví dụ chạy tay, lỗi hay gặp, độ phức tạp. Bài 13 lấy
  phần sắp xếp và lower_bound của sổ tay. Mỗi bài từ 16 trở đi MUST có mục "Khi nào nhận ra"
  (dấu hiệu trong đề) và "Độ phức tạp".
- **FR-020b**: Code trong bài MUST đọc từ bàn phím như mọi bài hiện có. Bài 16 MUST dạy cách thêm
  và bỏ freopen cho thi giấy và nộp online.
- **FR-020c**: Tên bài luyện ngoài (ClueOJ, VNOJ, CSES) MAY được nhắc như gợi ý luyện thêm, nhưng
  trang MUST NOT chép đề của các trang đó.
- **FR-021**: Mỗi bài mới MUST có đủ các phần như bài cũ: hình minh họa, so sánh Python, ví dụ
  đời thường, ý chính, lỗi hay gặp, chạy từng dòng, kiểm tra, bài tập. Bài mới MUST đạt mức tối
  thiểu ở FR-010 tới FR-014.
- **FR-022**: Mọi chỗ trên trang nói tới tổng số bài (trang chủ, lộ trình, tiến độ, câu hỏi thường
  gặp, chân trang) MUST hiện đúng tổng số bài mới.
- **FR-023**: Tra cứu Python → C++ MUST có thêm mục cho các lệnh được dạy trong bài mới.

**Giữ nguyên những gì đang chạy tốt**

- **FR-030**: Tiến độ và điểm cao nhất đã lưu MUST được giữ sau khi cập nhật.
- **FR-031**: Mọi đường dẫn bài cũ MUST mở đúng bài như trước.
- **FR-032**: Mọi nội dung mới MUST tuân theo hiến chương: màu (I), hiệu ứng (II), điện thoại (V).
- **FR-033**: Mọi lời văn mới MUST viết bằng tiếng Việt, gần gũi với học sinh, và so sánh với
  Python ở chỗ có thể.

### Key Entities

- **Bài học**: một chủ đề trong lộ trình. Có tên, thời lượng, mô tả, hình minh họa, phần giải
  thích, so sánh Python, ví dụ đời thường, ý chính, lỗi hay gặp, chương trình chạy từng dòng,
  câu kiểm tra, bài tập và lời giải.
- **Câu kiểm tra**: câu hỏi trong bài. Có các đáp án được trộn thứ tự, đáp án đúng và lời giải thích.
- **Câu luyện tập**: câu hỏi trong khu Luyện tập, thuộc về một bài. Có ba dạng: chọn đáp án,
  đoán kết quả, điền chỗ trống.
- **Lỗi hay gặp**: một cặp code sai và code đúng, kèm lời giải thích.
- **Mục tra cứu**: một lệnh Python cùng cách viết tương ứng trong C++, thuộc một nhóm.
- **Tiến độ**: danh sách bài đã học xong và điểm cao nhất, lưu trên trình duyệt của người học.
- **Mục trong danh sách lỗi**: mô tả lỗi, nơi xảy ra, mức độ, trạng thái.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 0 lỗi trang trên mọi trang, ở 4 tổ hợp: điện thoại sáng, điện thoại tối, máy tính
  sáng, máy tính tối.
- **SC-002**: 100% chương trình C++ hoàn chỉnh trong trang biên dịch được và in đúng như trang ghi.
- **SC-003**: Mỗi bài, cũ và mới, đạt đủ mức tối thiểu ở FR-010 tới FR-014. Đếm được trực tiếp trên trang.
- **SC-004**: Câu kiểm tra trong 10 bài cũ tăng từ 20 lên ít nhất 80. Bài tập tăng từ 10 lên ít
  nhất 40, cộng 10 thử thách. Khu Luyện tập tăng từ 34 câu lên ít nhất 120 câu (5 câu nhân 24 bài).
- **SC-004a**: Mỗi dạng trong Phần 1–9 của Sổ tay HSG có ít nhất một bài trong lộ trình dạy nó.
- **SC-005**: Người học đã có tiến độ trước khi cập nhật vẫn thấy đúng các bài đã xong sau khi cập nhật.
- **SC-006**: Mọi bài mới học trọn được trong thời lượng ghi trên bài, cộng trừ 10 phút.
- **SC-007**: Chủ dự án xem trên iPhone thật và xác nhận không thấy lỗi hiển thị hay giật ở bài mới.

## Assumptions

- Người học là học sinh mới học C++, đã biết chút Python. Trình độ bài mới tăng dần, không nhảy vọt.
- Bài mới dùng đúng cấu trúc và cách trình bày của bài cũ. Không thiết kế lại giao diện.
- Bài tập không chấm code tự động: người học tự làm, rồi bấm xem lời giải, như hiện nay.
- Mọi ví dụ dùng C++17 trở xuống, chạy được trên g++ phổ biến và các trang chạy code online
  như OnlineGDB.
- Việc sửa lỗi chỉ thấy trên iPhone thật được xác nhận bằng ảnh hoặc video của chủ dự án.
- Danh sách lỗi được giữ trong thư mục đặc tả này, không hiện trên trang web.
- Sổ tay kiến thức HSG Tin THCS (Claude Doc của chủ dự án, cập nhật 2026-12-15) là tư liệu, không
  được chép nguyên văn lên trang; nội dung được viết lại theo giọng và cấu trúc bài của Cream.
- Thứ tự đưa lên web: sửa lỗi, rồi làm kỹ 10 bài cũ, rồi bài 11–24 theo từng nhóm vài bài.
- Nội dung có thể đưa lên web theo từng đợt, ví dụ sửa lỗi trước, bài cũ sau, bài mới cuối,
  miễn mỗi đợt đều đạt các yêu cầu phía trên của đợt đó.

# Danh sách lỗi (FR-004)

Mức độ: cao (người học vấp hoặc học sai), vừa (khó dùng), thấp (lặt vặt).

| Mã | Nơi | Mô tả | Mức | Trạng thái |
|---|---|---|---|---|
| B-01 | Thanh chuyển bài, trang chủ, lộ trình, thanh tiến độ | Số 10 ghi cứng ở 9 chỗ; thêm bài 11 thì bấm ô bài 11 nhảy sang Luyện tập, tiến độ ghi sai "/10" | cao | Đã sửa (đợt 1) |
| B-02 | Kiểm tra nhanh | Không có cách làm lại sau khi đã chọn hết; không biết mình đúng ngay được bao nhiêu câu | vừa | Đã sửa: nút Làm lại, đếm đúng ngay lần đầu (đợt 1) |
| B-03 | Trang chủ, footer, mô tả trang | Ghi "Lộ trình 10 bài", "từ Hello World đến con trỏ" cố định | thấp | Đã sửa (đợt 1) |
| B-04 | Bài 9, Lỗi hay gặp | Giải thích lỗi `s.find(...) == -1` chưa nói rõ −1 được đổi thành `npos` | thấp | Đã sửa (đợt 2) |
| B-05 | Trang chủ | Câu giới thiệu, ô số liệu và hai câu hỏi thường gặp vẫn ghi "10 bài", "khoảng 4 tiếng" | vừa | Đã sửa: lấy số bài và thời lượng từ dữ liệu bài học; `tools/check-code.js` báo lỗi nếu còn số ghi cứng (T046, T050) |
| B-06 | Kiểm tra trong bài | Chọn sai không có lời giải thích (FR-010) | vừa | Đã sửa: sai từ lần thứ hai hiện gợi ý (T047) |
| B-07 | Bài 21 | Thiếu "tách số trong xâu" và "đếm xâu con" theo FR-020 | vừa | Đã sửa: thêm giải thích, 2 bài tập, 2 câu luyện tập (T048) |
| B-08 | Bài 16 | Chưa chỉ cách bỏ freopen khi nộp trực tuyến (FR-020b) | thấp | Đã sửa: thêm hướng dẫn và một lỗi hay gặp (T049) |
| B-09 | Thanh chọn bài (mọi bài, luyện tập) | Tên bài dưới vòng tròn chồng lên nhau ("ChuẩnChương"), tên dài xếp thành cột 6–7 dòng, bị cắt ở mép; điện thoại và máy tính | cao | Đã sửa (T051); máy kiểm tra cũ không bắt được vì không có tràn ngang, đã thêm bước kiểm tra (T053) |
| B-10 | Kiểm tra trong bài, máy tính | 4 đáp án xếp 3 + 1, lẻ một ô | thấp | Đã sửa: 2 × 2 (T052) |
| B-11 | Bài 11–24 | Mất hiệu ứng chữ bay vì danh sách từ khóa chỉ có cho bài 1–10 (chủ dự án phát hiện) | cao | Đã sửa (T054), thêm bước kiểm tra (T055) |
| B-12 | Bài 4 | Cả trang chưa dạy in số thực với số chữ số thập phân cố định (fixed, setprecision) và các hàm <cmath>, dù đề thi rất hay yêu cầu | vừa | Đã bổ sung: 2 đoạn giải thích, 2 bài tập, 3 câu kiểm tra, 1 lỗi hay gặp, 2 câu luyện tập, 3 dòng tra cứu (T057, T058) |
| B-13 | Bài 8 | Chưa giải thích phạm vi biến (cục bộ, toàn cục) dù bài 7, 11, 14 đã dùng "khai báo ngoài main" | thấp | Đã bổ sung: 1 đoạn giải thích, 2 câu kiểm tra, 1 lỗi hay gặp, 1 câu luyện tập (T059) |
| B-14 | Trang chủ, điện thoại, mạng chậm | Chân trang hiện ngay dưới menu rồi bị đẩy xuống khi nội dung vẽ xong, CLS 0,617 | cao | Đã sửa: giữ chỗ cho nội dung chính, CLS về 0 (T062) |
| B-15 | Bài 23 | Chưa có priority_queue cho các bài tham lam cần lấy nhỏ nhất/lớn nhất liên tục | vừa | Đã bổ sung (T060, T061) |

## Chốt (đợt 5)

- `tools/check-code.js`: 24 bài, 192 câu kiểm tra, 107 lỗi hay gặp, 96 bài tập, 24 thử thách, 125 câu luyện tập, 48 mục tra cứu; 238 chương trình biên dịch và chạy, 0 lỗi.
- `tools/audit.js`: 32 trang × 6 tổ hợp (360/390/1280 px, sáng/tối), 0 lỗi.
- Chưa kiểm trên iPhone thật: cần chủ dự án mở thử và báo nếu có chỗ giật hoặc vỡ hình.

## Chốt (sau rà soát hội tụ)

- `tools/check-code.js`: 24 bài, 192 câu kiểm tra, 108 lỗi hay gặp, 98 bài tập, 24 thử thách, 127 câu luyện tập; 241 chương trình chạy, 0 lỗi.
- `tools/audit.js`: 32 trang × 6 tổ hợp, 0 lỗi.

## Chốt (rà soát độ đủ ý)

- `tools/check-code.js`: 24 bài, 197 câu kiểm tra, 110 lỗi hay gặp, 100 bài tập, 24 thử thách, 130 câu luyện tập, 51 dòng tra cứu; 245 chương trình chạy, 0 lỗi.
- `tools/audit.js`: 32 trang × 6 tổ hợp, 0 lỗi.

## Chốt (tối ưu và priority_queue)

- CLS trang chủ (điện thoại, mạng chậm, CPU chậm 4 lần): 0,617 → 0. Khối việc dài nhất khi mở bài 24: khoảng 300 → 260 ms (CPU chậm 4 lần).
- `tools/check-code.js`: 199 câu kiểm tra, 111 lỗi hay gặp, 101 bài tập, 132 câu luyện tập, 52 dòng tra cứu; 247 chương trình chạy, 0 lỗi.
- `tools/audit.js`: 32 trang × 6 tổ hợp, 0 lỗi.

## Chốt (bầy con trỏ dựng bài)

- Hiệu ứng chạy khoảng 7,5 s (điện thoại) đến 9 s (máy tính); thoát bằng nút "Xong (Esc)", phím Esc hoặc đổi trang đều trả lại trang nguyên vẹn, tiêu điểm về nút.
- Điện thoại giả lập CPU chậm 4 lần: 455 khung hình, trung vị 16,7 ms, chỉ 1 khung quá 33 ms; CLS 0. Bật giảm chuyển động thì không hiện nút.
- `tools/check-code.js`: 247 chương trình, 0 lỗi. `tools/audit.js`: 1 báo "còn ẩn sau khi cuộn" ở bài 13 (máy tính, sáng) khi máy đang bận; chạy lại riêng 18 lượt không lặp lại, xếp là báo nhầm do thời gian đo.

## Chốt (tối ưu lần hai)

- B-16: hiệu ứng lặp vô hạn vẫn chạy khi đã cuộn khuất hoặc đang trong suốt (kể cả 4 bản sao chữ bay đứng chờ). Sửa: tạm dừng khi ra khỏi tầm nhìn, chạy lại khi quay vào; không bỏ hiệu ứng nào.
- Điện thoại giả lập CPU chậm 4 lần, đứng yên 5 s ở giữa trang (3 lượt): trang chủ 872–965 → 215–249 ms; bài 12 824–894 → 4–5 ms; luyện tập 648–715 → 4–5 ms.
- Hiệu ứng bầy con trỏ: 457 khung, không khung nào quá 17 ms; CLS 0.
- `tools/check-code.js` 0 lỗi; `tools/audit.js` 32 trang × 6 tổ hợp, 0 lỗi.

## Chốt (thanh cuộn thanh mục)

- B-17 (Mintoo tìm ra trên Windows): thanh mục trong bài hiện thanh cuộn ngang xám 10 px. Sửa: ẩn thanh cuộn, mờ mép báo còn mục, cuộn bằng bánh xe chuột/kéo chuột/vuốt. Bật thanh cuộn kiểu cổ điển để đo: 10 px → 0 px.
- `tools/check-code.js` 0 lỗi. `tools/audit.js` lần đầu báo 4 lỗi, trong đó có "còn ẩn sau khi cuộn" ở bài 12 (máy tính, tối); 3 lỗi còn lại không lưu được vì chỉ giữ dòng cuối. Chạy riêng 18 lượt không lặp lại; chạy lại toàn bộ: 0 lỗi.

## Chốt (nút bầy con trỏ, đoạn còn ẩn)

- B-18 (Mintoo tìm ra trên Windows): không thấy nút "Xem bầy dựng bài". Nguyên nhân: Windows tắt "Hiệu ứng hoạt ảnh" → trình duyệt báo giảm chuyển động → trang ẩn nút. Sửa: luôn hiện nút; ở chế độ giảm chuyển động con trỏ hiện sẵn, nhảy thẳng tới chỗ, không bay lượn. Chạy xong 5,2–5,5 s, trang trả lại nguyên vẹn.
- B-19: báo "còn ẩn sau khi cuộn" lặp lại không phải báo nhầm. Cuộn quá nhanh hoặc nhảy thẳng xuống thì đoạn bị lướt qua không bao giờ được hiện. Sửa: đoạn đã nằm trên màn hình thì hiện luôn. Cuộn nhanh qua 4 bài: 47 → 0 đoạn ẩn.
- `tools/check-code.js` 0 lỗi; `tools/audit.js` 32 trang × 6 tổ hợp: 0 lỗi.

## Chốt (bầy con trỏ tự chạy mọi trang)

- Thời gian cả màn: điện thoại 3,0–6,4 s, máy tính 3,1–7,3 s (Tra cứu ngắn nhất, Trang chủ dài nhất). Cuộn/chạm/bấm/phím bỏ qua ngay.
- Điện thoại giả lập CPU chậm 4 lần + mạng chậm, trung vị 3 lượt, trước → sau: vẽ đầu ~580 → ~560 ms (không đổi); khối việc dài nhất 137–262 → 146–253 ms (không đổi); CLS 0 → 0; khung p95 16,8 ms; tiêu đề hiện đủ chậm thêm 4–6 s (đúng bằng thời lượng hiệu ứng, phần dưới vẫn đọc được ngay).
- `tools/check-code.js` 0 lỗi; `tools/audit.js` 32 trang × 6 tổ hợp: 0 lỗi.

## Chốt (bầy nhanh hơn, kết thúc êm)

- Thời gian cả màn (máy thường): 3,0–7,3 s → 2,4–3,8 s. Giảm chuyển động: khoảng 2,3 s.
- Điện thoại giả lập chậm 4 lần + mạng chậm (trung vị 3 lượt), tiêu đề hiện đủ sớm hơn: Trang chủ 10,8 → 7,6 s; Bài 5 10,2 → 8,0 s; Luyện tập 7,9 → 6,8 s (tính từ lúc mở, gồm cả tải chữ). CLS 0; vẽ đầu không đổi.
- Kết thúc êm: lớp phủ mờ hết trong khoảng 0,45 s, không còn phần bị che.
- `tools/check-code.js` 0 lỗi; `tools/audit.js` 32 trang × 6 tổ hợp: 0 lỗi.

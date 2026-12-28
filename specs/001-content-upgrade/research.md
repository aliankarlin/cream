# Research: Nâng cấp nội dung Cream (001)

Mỗi mục: Quyết định, Lý do, Phương án đã cân nhắc.

## R1. Giữ một file `index.html` hay tách file nội dung

- **Quyết định**: giữ một file `index.html` như hiến chương quy định. Dữ liệu bài học vẫn là mảng
  `L`, câu luyện tập vẫn là mảng `P`, mục tra cứu vẫn là mảng `CHEAT`, cùng nằm trong file đó.
- **Lý do**: hiến chương (Ràng buộc kỹ thuật) yêu cầu một file, không có bước build. Ước tính
  sau nâng cấp file khoảng 550–700 KB. Mức này vẫn nhỏ hơn nhiều so với giới hạn của GitHub
  Pages và artifact, và tải nhanh trên điện thoại vì nén gzip còn khoảng 150 KB.
- **Đã cân nhắc**: tách `lessons/*.json` rồi tải bằng `fetch`. Cách này dễ sửa hơn, nhưng thêm
  bước tải, cần xử lý lỗi mạng, và trái hiến chương. Bị loại.

## R2. Bỏ các chỗ ghi cứng số 10 bài

- **Quyết định**: mọi con số tổng bài và vị trí ô "Luyện tập" trên thanh chuyển bài tính từ
  `L.length - 1`. Thay `i===11` bằng `i===L.length`. Thay chữ "10 bài", "/10" bằng biến.
- **Lý do**: FR-022. Nếu không sửa, khi thêm bài 11 thì bấm vào bài 11 trên thanh chuyển bài sẽ
  nhảy sang Luyện tập.
- **Đã cân nhắc**: chỉ đổi 10 thành 24. Cách này sẽ hỏng lại ngay lần thêm bài sau. Bị loại.

## R3. Mở rộng cấu trúc bài học mà vẫn tương thích

- **Quyết định**: thêm trường mới, vẫn đọc được trường cũ:
  - `exs`: mảng 4 bài tập `{t, sol, w}`. Bài nào chưa có `exs` thì dựng từ `ex`/`sol` cũ.
  - `ch`: thử thách `{t, hints[], sol, w}`.
  - `sig`: danh sách "Khi nào nhận ra", bắt buộc từ bài 16.
  - `cx`: một đoạn "Độ phức tạp", bắt buộc từ bài 16.
  - `ex2`: 1 ví dụ code mới cho FR-013, `{t, code, out}`.
  - `inp`: dữ liệu vào mẫu cho chương trình chạy từng dòng nếu có `cin`.
- **Lý do**: thêm từng bài một mà không phải viết lại hàm vẽ trang cho mọi bài cùng lúc. Bài cũ
  vẫn hiện đúng trong lúc nâng cấp dở.
- **Đã cân nhắc**: đổi tên mọi trường thành một cấu trúc mới. Rủi ro làm vỡ cả 10 bài cùng lúc.
  Bị loại.

## R4. Kiểm chứng code C++ (FR-002, FR-003, SC-002)

- **Quyết định**: viết script `tools/check-code.js` (Node, chạy trên máy kiểm tra, không chạy trên
  web). Script đọc `L` và `P` từ `index.html`, lấy mọi chương trình hoàn chỉnh (có `int main`):
  - `code` chạy từng dòng: ghép mọi `o` của các bước thành kết quả mong đợi;
  - `sol` bài tập và thử thách, `ex2.code`, code đúng trong lỗi hay gặp nếu là chương trình
    hoàn chỉnh;
  - câu luyện tập dạng `out` (đoán kết quả): bọc vào khung `main`, so với đáp án đúng.

  Mỗi chương trình được biên dịch bằng `g++ -std=c++17 -Wall -Wextra`, chạy với `inp` nếu có,
  rồi so kết quả. Có cảnh báo là báo lỗi, trừ khi đoạn code cố ý minh họa lỗi.
- **Lý do**: 192 câu kiểm tra, 96 bài tập, 24 thử thách thì không thể kiểm bằng mắt. g++ 13 có
  sẵn trên máy kiểm tra.
- **Đã cân nhắc**: chỉ biên dịch, không chạy. Cách này không bắt được sai kết quả. Bị loại.

## R5. Kiểm chứng giao diện (FR-001, SC-001)

- **Quyết định**: gom các script đã dùng trong các lần sửa trước (scan, func, wrap, fly, perf)
  thành `tools/audit.js` dùng Playwright. Script chạy mọi route ở 4 tổ hợp (360/390px và
  1280px, sáng và tối), cuộn hết trang, rồi kiểm:
  - lỗi trang;
  - tràn ngang;
  - màu có sắc độ 10°–40° (cam, nâu);
  - code ngắn bị gãy dòng;
  - phần tử còn ẩn sau khi đã cuộn;
  - chạy từng dòng tới bước cuối, chấm trắc nghiệm, một lượt luyện tập, tra cứu.
- **Lý do**: hiến chương nguyên tắc VI. Script cố định để mọi đợt đều chạy cùng một bộ kiểm tra.
- **Đã cân nhắc**: kiểm tay từng trang. Với 24 bài nhân 4 tổ hợp thì không đáng tin. Bị loại.

## R6. Hình minh họa cho bài mới

- **Quyết định**: mỗi bài mới có một hình SVG vẽ bằng các hàm đang có (`bx`, `ar`, `dia`, `tx`,
  `svg`), khóa `f11`…`f24`. Hình dùng đúng các lớp màu hiện có (`bx`, `bb`, `yy`, `ok`, `sf`, `aa`),
  không thêm màu mới.
- **Lý do**: hiến chương nguyên tắc I. Mọi hình tự đổi màu theo chế độ tối.
- **Đã cân nhắc**: dùng ảnh PNG. Ảnh không đổi theo chế độ tối và nặng hơn. Bị loại.

## R7. Thanh chuyển bài với 24 bài trên điện thoại

- **Quyết định**: giữ thanh chuyển bài cuộn ngang như hiện có, kiểm `fitRail` với 24 bài. Trang Bài
  học chia nhóm: "Nền tảng" (1–10), "Cấu trúc dữ liệu" (11–15), "Thuật toán thi HSG" (16–24).
- **Lý do**: 24 thẻ liền một danh sách thì khó tìm. Ba nhóm khớp với cách sổ tay chia dạng.
- **Đã cân nhắc**: thêm thanh bên. Chủ dự án đã yêu cầu bỏ thanh danh sách bên trái. Bị loại.

## R8. Tiến độ và điểm đã lưu

- **Quyết định**: giữ khóa `cpp-done` (đối tượng theo id bài) và `cpp-best` (phần trăm). Bài mới có
  id `bai-11`…`bai-24` nên hiện là chưa học. Điểm cao nhất là phần trăm nên vẫn đúng khi số câu đổi.
- **Lý do**: FR-030, SC-005. Đã thử ở lần sửa trước: dữ liệu hỏng hay sai kiểu không làm trang lỗi.

## R9. Nguồn nội dung bài 15–24

- **Quyết định**: dùng Sổ tay kiến thức HSG Tin THCS làm tư liệu. Mỗi ví dụ chạy tay trong sổ tay
  (ví dụ cộng dồn `a = [3, 1, 4, 1, 5]`, chặt nhị phân Factory Machines, sàng tới 30) trở thành
  chương trình chạy từng dòng hoặc ví dụ, và được kiểm lại bằng R4. Lỗi hay gặp lấy từ mục "Lỗi
  hay gặp" của sổ tay. Bài luyện ngoài chỉ nhắc tên kèm nơi đăng.
- **Lý do**: FR-020a, FR-020c. Sổ tay ghi đã biên dịch thử, nhưng vài đoạn code bị vỡ định dạng
  khi đọc, nên mọi code vẫn phải kiểm lại.

## R10. Chia đợt đưa lên web

- **Quyết định**: 5 đợt, mỗi đợt qua R4 và R5 rồi mới đưa lên `main`:
  1. Sửa lỗi và hạ tầng (R2, R3, `tools/`)
  2. Làm kỹ bài 1–10 và Luyện tập cho bài 1–10
  3. Bài 11–15
  4. Bài 16–19
  5. Bài 20–24
- **Lý do**: mỗi đợt người học đều được dùng một bản chạy tốt. Lỗi lọt vào cũng chỉ ở một nhóm bài.

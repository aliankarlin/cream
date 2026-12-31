# Tasks: Nâng cấp nội dung Cream

**Input**: tài liệu thiết kế trong `specs/001-content-upgrade/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-routes.md, quickstart.md

**Tests**: hai script kiểm chứng `tools/check-code.js` và `tools/audit.js` là yêu cầu của hiến chương
(nguyên tắc IV, VI), nên được làm ở Phase 1 và chạy cuối mỗi phase.

Mọi việc sửa `index.html` (cùng một file) nên làm tuần tự; [P] chỉ đánh cho việc ở file khác.

## Phase 1: Setup

- [X] T001 [P] Viết `tools/check-code.js`: đọc `index.html`, lấy mảng `L` và `P`, biên dịch mọi chương trình hoàn chỉnh bằng `g++ -std=c++17 -Wall -Wextra`, chạy với `L[i].inp`, so kết quả với ghép `steps[].o`, `ex2.out`, đáp án câu `out`; đếm số lượng theo data-model.md (`Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`, `Bài học.sig`, `Bài học.cx`, `Câu luyện tập.b`) (R4)
- [X] T002 [P] Viết `tools/audit.js` gộp scan/func/wrap/fly cũ: mọi route trong contracts/ui-routes.md × 360/390/1280px × sáng/tối; kiểm lỗi trang, tràn ngang, sắc độ 10°–40°, code ngắn gãy dòng, chạy từng dòng tới cuối, chấm kiểm tra, một lượt luyện tập, tra cứu (R5)
- [X] T003 Chạy hai script trên bản hiện tại, ghi mọi lỗi tìm được vào `specs/001-content-upgrade/bugs.md` theo mẫu ở data-model.md (Danh sách lỗi)

## Phase 2: Foundational (chặn mọi user story)

- [X] T004 Bỏ số 10 ghi cứng trong `index.html`: `i===11` → `i===L.length`, chữ "10 bài", "/10", thanh chuyển bài, trang chủ, lộ trình đều tính từ `L.length-1` (R2, FR-022)
- [X] T005 Mở rộng `lessonPg` trong `index.html` đọc trường mới theo data-model.md: `Bài học.exs` (dựng từ `ex`/`sol` khi thiếu), `Bài học.ch` (gợi ý mở dần), `Bài học.ex2`, `Bài học.sig`, `Bài học.cx`, `Bài học.ext`, `Bài học.grp`; mục lục chỉ hiện mục có thật, theo thứ tự ở contracts/ui-routes.md (R3)
- [X] T006 Chấm kiểm tra trong `index.html` chạy được với số câu tùy ý (≥ 8) và có nút "Làm lại"; trộn đáp án giữ nguyên
- [X] T007 Trang Bài học trong `index.html` chia nhóm theo `Bài học.grp` (data-model.md); route `#luyen-tap-N` chấp nhận N tới `L.length-1` (contracts/ui-routes.md)
- [X] T008 Chạy `tools/check-code.js` và `tools/audit.js`: 10 bài cũ hiện như trước, 0 lỗi mới

**Checkpoint**: hạ tầng sẵn sàng, thêm bài không làm hỏng trang.

## Phase 3: User Story 1 - Học không vấp lỗi (P1) 🎯 MVP

**Goal**: mọi lỗi trong bugs.md được sửa hoặc ghi lý do.
**Independent Test**: quickstart bước 1–2 qua với 0 lỗi trên 10 bài hiện có.

- [X] T009 [US1] Sửa mọi lỗi code C++ (không biên dịch, kết quả bước không khớp, câu `out` sai đáp án) trong `index.html` theo bugs.md (FR-002, FR-003)
- [X] T010 [US1] Sửa mọi lỗi giao diện và chức năng trong bugs.md ở `index.html` (FR-001)
- [X] T011 [US1] Cập nhật trạng thái từng lỗi trong `specs/001-content-upgrade/bugs.md` (FR-004)
- [X] T012 [US1] Chạy quickstart bước 1–2; đưa lên `main`, xác nhận mã băm web thật (quickstart bước 4)

## Phase 4: User Story 2 - Hiểu sâu hơn ở các bài đã có (P2)

**Goal**: bài 1–10 đạt mức Kỹ.
**Independent Test**: `check-code.js` báo mỗi bài 1–10 đủ ≥ 8 `qz`, ≥ 4 `err`, ≥ 4 `exs`, có `ch`, `ex2`, ≥ 3 đoạn `more`; mọi code chạy đúng.

- [X] T013 [US2] Làm kỹ bài 1 "Chương trình đầu tiên" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T014 [US2] Làm kỹ bài 2 "Biến và kiểu dữ liệu" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T015 [US2] Làm kỹ bài 3 "Nhập dữ liệu với cin" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T016 [US2] Làm kỹ bài 4 "Toán tử và phép tính" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T017 [US2] Làm kỹ bài 5 "Rẽ nhánh if / else" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T018 [US2] Làm kỹ bài 6 "Vòng lặp for và while" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T019 [US2] Làm kỹ bài 7 "Mảng và vector" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T020 [US2] Làm kỹ bài 8 "Hàm" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T021 [US2] Làm kỹ bài 9 "Chuỗi string" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T022 [US2] Làm kỹ bài 10 "Tham chiếu và con trỏ" trong `index.html`: thêm đoạn `more`, `ex2`, nâng `qz` lên ≥ 8, `err` ≥ 4, `exs` 4 bài dễ→khó, 1 `ch` có gợi ý (data-model.md `Bài học.more`, `Bài học.ex2`, `Bài học.qz`, `Bài học.err`, `Bài học.exs`, `Bài học.ch`); giữ nguyên mọi mục cũ (FR-015)
- [X] T023 [US2] Thêm câu luyện tập cho bài 1–10 trong mảng `P` của `index.html` để mỗi bài ≥ 5 câu, có ít nhất 1 câu `out` (data-model.md `Câu luyện tập.b`, `Câu luyện tập.k`)
- [X] T024 [US2] Chạy quickstart bước 1–2; đưa lên `main`, xác nhận mã băm

## Phase 5: User Story 3 - Học tiếp sau bài 10 (P3)

**Goal**: bài 11–24 đầy đủ cấu trúc, lấy Sổ tay HSG làm tư liệu (FR-020a).
**Independent Test**: lộ trình hiện 24 bài; `check-code.js` báo bài 11–24 đủ cấu trúc, bài 16–24 có `sig` và `cx`; tra cứu có lệnh mới.

- [X] T025 [US3] Viết bài 11 "Mảng 2 chiều" trong `index.html`: phần tử `L[11]` (`id` bai-11, `grp` ctdl) đủ mọi trường bắt buộc theo data-model.md (Bài học), hình `f11` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T026 [US3] Viết bài 12 "struct" trong `index.html`: phần tử `L[12]` (`id` bai-12, `grp` ctdl) đủ mọi trường bắt buộc theo data-model.md (Bài học), hình `f12` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T027 [US3] Viết bài 13 "Sắp xếp và tìm kiếm" trong `index.html`: phần tử `L[13]` (`id` bai-13, `grp` ctdl) đủ mọi trường bắt buộc theo data-model.md (Bài học), hình `f13` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T028 [US3] Viết bài 14 "Đệ quy" trong `index.html`: phần tử `L[14]` (`id` bai-14, `grp` ctdl) đủ mọi trường bắt buộc theo data-model.md (Bài học), hình `f14` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T029 [US3] Viết bài 15 "map và set" trong `index.html`: phần tử `L[15]` (`id` bai-15, `grp` ctdl) đủ mọi trường bắt buộc theo data-model.md (Bài học), hình `f15` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T030 [US3] Chạy quickstart bước 1–2 cho bài đến 15; đưa lên `main`, xác nhận mã băm
- [X] T031 [US3] Viết bài 16 "Độ phức tạp và nền tảng phòng thi" trong `index.html`: phần tử `L[16]` (`id` bai-16, `grp` hsg) đủ mọi trường bắt buộc theo data-model.md (Bài học), `sig` ≥ 3, `cx`, `ext`, hình `f16` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T032 [US3] Viết bài 17 "Mảng cộng dồn và hiệu mảng" trong `index.html`: phần tử `L[17]` (`id` bai-17, `grp` hsg) đủ mọi trường bắt buộc theo data-model.md (Bài học), `sig` ≥ 3, `cx`, `ext`, hình `f17` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T033 [US3] Viết bài 18 "Chặt nhị phân" trong `index.html`: phần tử `L[18]` (`id` bai-18, `grp` hsg) đủ mọi trường bắt buộc theo data-model.md (Bài học), `sig` ≥ 3, `cx`, `ext`, hình `f18` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T034 [US3] Viết bài 19 "Hai con trỏ và cửa sổ trượt" trong `index.html`: phần tử `L[19]` (`id` bai-19, `grp` hsg) đủ mọi trường bắt buộc theo data-model.md (Bài học), `sig` ≥ 3, `cx`, `ext`, hình `f19` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T035 [US3] Chạy quickstart bước 1–2 cho bài đến 19; đưa lên `main`, xác nhận mã băm
- [X] T036 [US3] Viết bài 20 "Số học" trong `index.html`: phần tử `L[20]` (`id` bai-20, `grp` hsg) đủ mọi trường bắt buộc theo data-model.md (Bài học), `sig` ≥ 3, `cx`, `ext`, hình `f20` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T037 [US3] Viết bài 21 "Xâu nâng cao" trong `index.html`: phần tử `L[21]` (`id` bai-21, `grp` hsg) đủ mọi trường bắt buộc theo data-model.md (Bài học), `sig` ≥ 3, `cx`, `ext`, hình `f21` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T038 [US3] Viết bài 22 "Quy hoạch động cơ bản" trong `index.html`: phần tử `L[22]` (`id` bai-22, `grp` hsg) đủ mọi trường bắt buộc theo data-model.md (Bài học), `sig` ≥ 3, `cx`, `ext`, hình `f22` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T039 [US3] Viết bài 23 "Tham lam" trong `index.html`: phần tử `L[23]` (`id` bai-23, `grp` hsg) đủ mọi trường bắt buộc theo data-model.md (Bài học), `sig` ≥ 3, `cx`, `ext`, hình `f23` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T040 [US3] Viết bài 24 "DFS và BFS" trong `index.html`: phần tử `L[24]` (`id` bai-24, `grp` hsg) đủ mọi trường bắt buộc theo data-model.md (Bài học), `sig` ≥ 3, `cx`, `ext`, hình `f24` trong `FIG` (R6), ≥ 5 câu luyện tập trong `P`
- [X] T041 [US3] Chạy quickstart bước 1–2 cho bài đến 24; đưa lên `main`, xác nhận mã băm
- [X] T042 [US3] Thêm nhóm tra cứu "Cấu trúc dữ liệu" và "Thi HSG" vào `CHEAT` trong `index.html` (data-model.md, Mục tra cứu; FR-023)

## Phase 6: Polish

- [X] T043 Kiểm SC-004, SC-004a bằng `tools/check-code.js` (đếm tổng số câu, bài tập, thử thách, câu luyện tập)
- [X] T044 Cập nhật bản xem thử artifact bằng `index.html` mới
- [X] T045 Đánh dấu xong `specs/001-content-upgrade/checklists/requirements.md` và chốt `bugs.md`

## Dependencies

- Phase 1 → Phase 2 → US1 → US2 → US3 → Polish. Cùng sửa một file nên làm tuần tự.
- T001 và T002 song song (hai file khác nhau).
- Trong US2 và US3, mỗi bài độc lập về nội dung; có thể làm theo bất kỳ thứ tự nào trong nhóm.

## Parallel Example

```text
T001 tools/check-code.js  ‖  T002 tools/audit.js
```

## Implementation Strategy

MVP là US1 (Phase 1–3): trang hết lỗi, có công cụ kiểm chứng. Sau đó mỗi phase là một đợt đưa lên
web theo plan.md: US2 (bài 1–10), US3 chia ba đợt (11–15, 16–19, 20–24).

## Phase 7: Convergence

- [X] T046 Sửa trang chủ trong `index.html`: câu giới thiệu, ô số bài học và hai câu hỏi thường gặp ("Học hết mất bao lâu", "Học xong … thì học gì tiếp") lấy số bài và tổng thời lượng từ `L` per FR-022 (contradicts)
- [X] T047 Phần Kiểm tra trong `index.html`: chọn sai lần đầu thì nhắc thử lại, sai từ lần hai thì hiện lời giải thích `qz[3]` dưới dạng gợi ý per FR-010 (partial)
- [X] T048 Bổ sung bài 21 trong `index.html`: đoạn giải thích, bài tập và câu luyện tập cho "tách số trong xâu" và "đếm xâu con" per FR-020 (partial)
- [X] T049 Bổ sung bài 16 trong `index.html`: cách bỏ freopen khi nộp trực tuyến (biến thành chú thích) và một lỗi hay gặp về việc quên bỏ per FR-020b (partial)
- [X] T050 Thêm vào `tools/check-code.js` kiểm tra chữ ghi cứng số bài ("10 bài") trong phần trang không thuộc bài học per FR-022 (partial)

## Phase 8: Convergence

Rà soát bằng mắt 128 ảnh chụp (điện thoại 390 px và máy tính 1280 px, sáng và tối) theo yêu cầu "rà soát cả phần nhìn, UI/UX".

- [X] T051 Sửa thanh chọn bài trong `index.html` (`.rail`, `.st span`, `railHtml`): tên bài chồng lên nhau và cao tới 7 dòng khi có 26 điểm dừng; mỗi điểm rộng cố định, tên tối đa 2 dòng (bài đang học 3 dòng), thanh tiến độ dừng đúng tâm bài đang học per FR-001, Constitution V (contradicts)
- [X] T052 Chia đáp án trắc nghiệm thành 2 cột trên máy tính, 1 cột trên điện thoại trong `index.html` (`.opts`) để 4 đáp án không lẻ 3 + 1 per FR-001 (partial)
- [X] T053 Thêm vào `tools/audit.js` bước bắt chữ chồng nhau trên thanh chọn bài per SC-001 (partial)
- [X] T054 Thêm từ khóa chữ bay cho bài 11–24 vào `KEYW` trong `index.html` (mỗi từ nằm trong tên bài) để hiệu ứng chữ bay ở phần Hình dung chạy như bài 1–10 per Constitution II (contradicts)
- [X] T055 Thêm vào `tools/check-code.js` bước báo lỗi khi bài thiếu từ khóa chữ bay per Constitution II (partial)
- [X] T056 Cho `tools/audit.js` chờ đủ thời gian hiệu ứng hiện dần (1,5 s) trước khi đo, tránh báo nhầm "còn ẩn sau khi cuộn" per SC-001 (partial)

## Phase 9: Convergence

Rà soát độ đủ ý của 24 bài theo yêu cầu "kiểm tra lại toàn bộ bài học xem đã đủ ý chưa". Cấu trúc mọi bài đã đủ FR-010…FR-014, FR-020a; khoảng trống nằm ở nội dung bài nền tảng.

- [X] T057 Bổ sung bài 4 trong `index.html`: thư viện `<cmath>` (sqrt, abs, floor, ceil, round, khác biệt round của Python) và in số thực với `fixed << setprecision(k)` (giống f"{x:.2f}"), kèm 2 bài tập, 3 câu kiểm tra, 1 lỗi hay gặp, 2 câu luyện tập; hiện cả trang chưa dạy định dạng số thực dù đề thi rất hay yêu cầu per FR-013, FR-033 (missing)
- [X] T058 Thêm vào Tra cứu Python → C++ (nhóm Biến và phép tính) các dòng: in 2 chữ số thập phân, căn bậc hai, làm tròn xuống/lên per FR-023 (missing)
- [X] T059 Bổ sung bài 8 trong `index.html`: phạm vi biến (cục bộ, toàn cục, biến toàn cục tự bằng 0, vì sao mảng lớn khai báo ngoài main), kèm 2 câu kiểm tra, 1 lỗi hay gặp, 1 câu luyện tập; các bài 7, 11, 14 đã dùng "ngoài main/toàn cục" mà chưa bài nào giải thích per FR-013 (partial)

## Phase 10: Convergence

Theo yêu cầu "Thêm priority_queue" và "tối ưu lại trang web". Đo trên GitHub Pages (CPU chậm 4 lần, khổ 390 px): cuộn mượt 60 khung/giây, nhưng trang chủ có CLS 0,617 (chân trang hiện ở y = 65 rồi bị đẩy xuống khi nội dung vẽ xong).

- [X] T060 [US2] Thêm priority_queue vào bài 23 trong `index.html`: 1 đoạn giải thích (so với heapq của Python, greater<int>), 1 dấu hiệu, 1 bài tập (gộp đống chi phí nhỏ nhất), 2 câu kiểm tra, 1 lỗi hay gặp, 2 câu luyện tập, tô màu từ khóa priority_queue per FR-013, FR-020a (missing)
- [X] T061 Thêm dòng "Hàng đợi ưu tiên" vào Tra cứu Python → C++ (nhóm Cấu trúc dữ liệu) per FR-023 (missing)
- [X] T062 Giữ chỗ cho nội dung chính trước khi vẽ (`#app:empty{min-height:100vh}`) để chân trang không nhảy, đưa CLS trang chủ về dưới 0,1 per Constitution V (contradicts)
- [X] T063 Thêm `preconnect` tới fonts.gstatic.com (crossorigin) để tải phông sớm hơn per Constitution V (partial)
- [X] T064 Bỏ ép trình duyệt tính lại bố cục ở lần vẽ đầu của phần chạy từng dòng (chỉ chạy hiệu ứng nảy khi bấm bước) per Constitution V (partial)

## Phase 11: Hiệu ứng "bầy con trỏ dựng bài" (bản gọn)

Theo yêu cầu "Làm bản gọn". Ý tưởng lấy từ mô tả công khai của extension Swarm Rebuild; code tự viết từ đầu, không chép hay mở code của swarm-cursors hay trang Swarm (cả hai chưa có giấy phép).

- [X] T065 [US2] Thêm nút "Xem bầy dựng bài" vào hàng thẻ ở đầu mỗi bài trong `index.html`; ẩn khi người dùng bật giảm chuyển động per Constitution II
- [X] T066 [US2] Viết lớp phủ trong `index.html`: 8 con trỏ (điện thoại) hoặc 10 (máy tính), màu lấy từ bảng màu bài (không vàng, không cam, không nâu), lần lượt kéo khung có nhãn kích thước, kẻ đường gióng, "gõ" đường dẫn, tiêu đề, đoạn giới thiệu, hiện hàng thẻ và thanh chọn bài; không nhạc; không sửa nội dung thật; chỉ dùng transform và clip-path, không blur hay bóng động per Constitution I, II, V
- [X] T067 [US2] Thoát được bằng nút "Xong" và phím Esc, tự dừng khi đổi trang; trả lại trang nguyên vẹn (vị trí cuộn, tiêu điểm) per Constitution V
- [X] T068 Kiểm tra: không lỗi trang, không tràn ngang, CLS vẫn 0, khung hình mượt trên điện thoại giả lập chậm; chạy `tools/audit.js` và `tools/check-code.js` per SC-001

## Phase 12: Convergence (tối ưu lần hai)

Theo yêu cầu "Xong nhớ tối ưu lại". Đo trên điện thoại giả lập CPU chậm 4 lần: khi trang đứng yên, các hiệu ứng CSS lặp vô hạn vẫn chạy cả khi đã cuộn khuất hoặc đang trong suốt (giữa bài 12: 895 ms CPU mỗi 5 s; trang chủ: khoảng 2 000 ms).

- [X] T069 Tạm dừng hiệu ứng lặp vô hạn khi phần tử ra khỏi tầm nhìn (lề 150 px) hoặc trong suốt, chạy lại khi quay vào, trong `index.html`; không bỏ hiệu ứng nào per Constitution II, V (partial)
- [X] T070 Cho các bản sao chữ bay (`.kfly2`) chỉ chạy hiệu ứng màu khi đang bay per Constitution II, V (partial)
- [X] T071 Đo lại trước/sau: CPU khi đứng yên, khối việc dài nhất lúc mở, khung hình khi cuộn, CLS; chạy `tools/audit.js`, `tools/check-code.js` per SC-001

## Phase 13: Convergence (thanh cuộn thanh mục)

Mintoo báo trên Windows: dưới thanh mục của bài (Hình dung … Thử thách) hiện thanh cuộn ngang xám to, xấu. Tái hiện khi bật thanh cuộn kiểu cổ điển: cao 10 px.

- [X] T072 Ẩn thanh cuộn của `.toc` trong `index.html` (Chrome/Edge/Firefox), giữ vuốt trên điện thoại per Constitution I, V (contradicts)
- [X] T073 Báo còn mục bằng mờ dần ở mép, cho cuộn ngang bằng bánh xe chuột (hết mục thì trả lại cuộn trang) và kéo chuột, bấm mục vẫn nhảy đúng per Constitution V (missing)
- [X] T074 Kiểm tra: thanh cuộn 0 px (trước 10 px) ở 390/900 px, sáng/tối; `tools/audit.js`, `tools/check-code.js` per SC-001

## Phase 14: Convergence (nút bầy con trỏ không hiện)

Mintoo mở trên Windows không thấy nút "Xem bầy dựng bài". Nguyên nhân: Windows tắt "Hiệu ứng hoạt ảnh" thì trình duyệt báo giảm chuyển động, và trang đang ẩn hẳn nút trong trường hợp này.

- [X] T075 Luôn hiện nút "Xem bầy dựng bài" trong `index.html`, kể cả khi bật giảm chuyển động per US/FR nút bầy (contradicts)
- [X] T076 Khi giảm chuyển động: con trỏ hiện sẵn gần chỗ làm, không bay từ ngoài vào, không lượn lờ, không lò xo; vẫn kẻ khung, gõ chữ, quét hiện per Constitution II (partial)
- [X] T077 Kiểm tra cả hai chế độ ở 390/1280 px, sáng/tối: nút hiện, chạy xong, trang trả lại nguyên vẹn, không lỗi; `tools/audit.js`, `tools/check-code.js` per SC-001
- [X] T078 Hiện luôn các đoạn hiện-dần bị lướt qua khi cuộn quá nhanh hoặc nhảy thẳng xuống (trước: 47 đoạn còn ẩn ở 4 bài, sau: 0) — nguyên nhân thật của báo "còn ẩn sau khi cuộn" lặp lại per Constitution VI (contradicts)

## Phase 15: Bầy con trỏ tự chạy trên mọi trang

Mintoo: "ý mình muốn là hiệu ứng này là mặc định mỗi lần mở trang mà và làm cái này với mọi trang á".

- [X] T079 Tự chạy hiệu ứng mỗi lần mở trang (tải lần đầu và mỗi lần đổi trang) trong `index.html`, không cần bấm nút; nút "Xem bầy dựng bài" giữ lại để xem lại per yêu cầu Mintoo (missing)
- [X] T080 Áp dụng cho mọi trang: trang chủ (tiêu đề, đoạn dẫn, nút, số liệu, khung ví dụ), Bài học, Chuẩn bị, các bài, Tra cứu, Luyện tập; chỉ dựng phần đang thấy trên màn hình per yêu cầu Mintoo (missing)
- [X] T081 Không khóa trang: cuộn, chạm, bấm hoặc gõ phím là bỏ qua ngay; giữ nút Xong/Esc; đổi trang giữa chừng thì dừng bản cũ; bật giảm chuyển động thì không tự chạy (vẫn có nút) per Constitution II (partial)
- [X] T082 Rút thời gian còn khoảng 0,65 lần; đo trước/sau trên điện thoại giả lập chậm: vẽ đầu, lúc tiêu đề hiện đủ, khối việc dài nhất, CLS, khung hình; `tools/audit.js`, `tools/check-code.js` per SC-001

## Phase 16: Bầy con trỏ nhanh hơn, kết thúc êm

Mintoo: "Animation hơi chậm á với cái kia kh cần cancel hoạt ảnh đâu nghĩ ra cách nào tinh tế hơn á".

- [X] T083 Tăng tốc trong `index.html`: các phần dựng gối nhau (phần sau bắt đầu khi phần trước còn đang gõ), nhịp chung còn 0,45 lần; mỗi màn còn khoảng 2,4–3,8 s per yêu cầu Mintoo (partial)
- [X] T084 Bỏ kiểu cắt ngang khi cuộn/chạm/phím/Xong: phần chưa dựng hiện mờ dần, bầy bay ra, lớp phủ mờ đi trong khoảng 0,4 s; đổi trang thì dọn ngay per yêu cầu Mintoo (contradicts)
- [X] T085 Máy bật giảm chuyển động vẫn tự chạy bản nhẹ: con trỏ chỉ hiện mờ dần tại chỗ đang làm rồi ẩn, không bay, không lượn per Constitution II + yêu cầu Mintoo (partial)
- [X] T086 Kiểm tra mọi trang ở 390/1280 px, sáng/tối, cả hai chế độ; đo lại trên điện thoại giả lập chậm; `tools/audit.js`, `tools/check-code.js` per SC-001

## Phase 17: Bỏ nút xem bầy

Mintoo: "Bỏ cái nút xem bầy dựng bài đi".

- [X] T087 Gỡ nút "Xem bầy dựng bài" khỏi hàng thẻ đầu bài, cùng CSS và đoạn bắt sự kiện của nút, trong `index.html`; hiệu ứng vẫn tự chạy mỗi lần mở trang per yêu cầu Mintoo (unrequested)
- [X] T088 Kiểm tra: không còn nút, hiệu ứng vẫn chạy trên mọi trang ở 390/1280 px, sáng/tối, cả chế độ giảm chuyển động; `tools/audit.js`, `tools/check-code.js` per SC-001

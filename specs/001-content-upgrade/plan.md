# Implementation Plan: Nâng cấp nội dung Cream

**Branch**: `main-bkotx9` | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

## Summary

Kế hoạch có ba phần:

- Sửa mọi lỗi còn lại.
- Làm kỹ 10 bài cũ: mỗi bài có ≥ 8 câu kiểm tra, ≥ 4 bài tập, 1 thử thách, ≥ 4 lỗi hay gặp và
  thêm một phần giải thích.
- Thêm 14 bài mới (11–24) theo Sổ tay HSG. Lộ trình thành 24 bài, Luyện tập có ≥ 120 câu.

Cách làm:

- Vẫn là một file `index.html`. Mảng `L` có thêm vài trường mới nhưng vẫn đọc được trường cũ.
- Bỏ mọi chỗ ghi cứng số 10.
- Có hai script kiểm chứng: một cho code C++ (g++), một cho giao diện (Playwright).
- Đưa lên web theo 5 đợt.

## Technical Context

**Language/Version**:
- Trang: HTML5, CSS, JavaScript thuần (ES2020).
- Nội dung dạy: C++17.

**Primary Dependencies**: Google Fonts (Be Vietnam Pro, JetBrains Mono). Không thư viện JS.

**Storage**: `localStorage` của trình duyệt (`cpp-done`, `cpp-best`).

**Testing**:
- `tools/check-code.js` (Node + g++ 13, C++17)
- `tools/audit.js` (Playwright + Chromium)
- Thử tay trên iPhone thật

**Target Platform**: trình duyệt điện thoại và máy tính. Ưu tiên Safari iOS và Chrome Android.

**Project Type**: website tĩnh một trang (GitHub Pages, nhánh `main`).

**Performance Goals**: cuộn mượt trên iPhone, không giật như lỗi đã sửa ở `5288e6c`. Trang bài
hiện ra dưới 1 giây sau khi bấm chuyển bài.

**Constraints**:
- một file, không có bước build
- không màu cam hay nâu
- không blur hay drop-shadow động
- không tràn ngang ở 360px

**Scale/Scope**:
- 24 bài, ≥ 192 câu kiểm tra, ≥ 96 bài tập, 24 thử thách
- ≥ 120 câu luyện tập
- file khoảng 550–700 KB

## Constitution Check

| Nguyên tắc | Cách kế hoạch tuân theo | Đạt |
|---|---|---|
| I. Kem và đen, không nâu, không cam | Hình mới chỉ dùng các lớp màu có sẵn (R6). `audit.js` quét sắc độ 10°–40°. | ✅ |
| II. Giữ hiệu ứng, nhẹ trên điện thoại | Không bỏ hiệu ứng nào. Bài mới dùng lại `.rv`, `.fx` và chữ bay hiện có. Không thêm blur hay phần tử fixed. | ✅ |
| III. Làm đúng phạm vi | Chỉ làm trong FR của spec. Tên nhóm bài (R7) là cách chia, sẽ đưa vài phương án để chủ dự án chọn trước đợt 3. | ✅ |
| IV. Bài dạy đủ và chạy được | `check-code.js` biên dịch và chạy mọi code (R4). Đáp án trộn thứ tự (giữ cơ chế hiện có). | ✅ |
| V. Điện thoại trước tiên | `audit.js` chạy ở 360/390px. Thử thật trên iPhone ở mỗi đợt (quickstart bước 3). | ✅ |
| VI. Kiểm chứng rồi mới báo xong | Mỗi đợt qua quickstart. So mã băm với web thật. | ✅ |
| VII. Riêng tư | Không thêm gì gửi ra ngoài. Không đổi khóa lưu. | ✅ |

**Ràng buộc kỹ thuật** (một file, thuần, không build): giữ nguyên. Thư mục `tools/` chỉ dùng để
kiểm tra, không được trang tải.

Kiểm lại sau Phase 1: data model và contract không thêm phụ thuộc, không đổi khóa lưu. Không có
vi phạm nào.

## Project Structure

### Documentation (this feature)

```text
specs/001-content-upgrade/
├── spec.md
├── plan.md              # file này
├── research.md          # R1–R10
├── data-model.md        # bài học, câu luyện tập, tra cứu, tiến độ
├── quickstart.md        # cách kiểm chứng một đợt
├── contracts/
│   └── ui-routes.md     # đường dẫn và mục trong trang bài
├── checklists/
│   └── requirements.md
├── bugs.md              # tạo ở đợt 1
└── tasks.md             # /speckit-tasks tạo
```

### Source Code (repository root)

```text
index.html               # toàn bộ trang (CSS, dữ liệu L/P/CHEAT/FIG, JS)
tools/
├── check-code.js        # tách code từ index.html, g++ -std=c++17, chạy và so kết quả
└── audit.js             # Playwright: mọi route × khổ × sáng/tối
```

**Structure Decision**: giữ một file `index.html` theo hiến chương. Thêm thư mục `tools/` cho hai
script kiểm chứng. Thư mục này không ảnh hưởng tới trang đang chạy.

## Các đợt

| Đợt | Nội dung | Điều kiện xong |
|---|---|---|
| 1 | Hạ tầng và sửa lỗi: `tools/`, bỏ số 10 ghi cứng, trường mới trong `L`, mục lục động, `bugs.md` | quickstart qua, 10 bài cũ hiện như trước |
| 2 | Làm kỹ bài 1–10, thêm câu luyện tập cho bài 1–10 (≥ 50 câu) | SC-004 phần bài cũ |
| 3 | Bài 11–15 (mảng 2 chiều, struct, sắp xếp và tìm kiếm, đệ quy, map và set) | FR-021 cho 5 bài |
| 4 | Bài 16–19 (nền tảng phòng thi và độ phức tạp, cộng dồn, chặt nhị phân, hai con trỏ) | có `sig` và `cx` |
| 5 | Bài 20–24 (số học, xâu nâng cao, QHĐ, tham lam, DFS và BFS), tra cứu mới, ≥ 120 câu luyện tập | SC-004, SC-004a |

## Complexity Tracking

Không có vi phạm hiến chương nào cần giải trình.

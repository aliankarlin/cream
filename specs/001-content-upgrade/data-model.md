# Data Model: Nâng cấp nội dung Cream (001)

Mọi dữ liệu nằm trong `index.html`. Chữ có thể chứa HTML đơn giản (`<code>`, `<b>`) ở các trường
được ghi chú "HTML". Code C++ viết bằng `String.raw` (`R\`...\``).

## Bài học: phần tử của mảng `L`

`L[0]` là trang Chuẩn bị. `L[1]`…`L[24]` là bài 1–24, theo đúng thứ tự lộ trình.

| Trường | Kiểu | Bắt buộc | Ý nghĩa và ràng buộc |
|---|---|---|---|
| `id` | chuỗi | có | `bai-N`. Không đổi với bài đã có (FR-031). |
| `t` | chuỗi | có | Tên bài. |
| `min` | số | có | Thời lượng (phút). Mức kỹ: 35–50 phút. |
| `desc` | chuỗi | có | Mô tả một dòng trên thẻ bài. |
| `grp` | chuỗi | có (mới) | `nen` (1–10), `ctdl` (11–15), `hsg` (16–24). |
| `fig` | chuỗi | có | Khóa hình trong `FIG`. |
| `intro` | chuỗi | có | Câu mở bài. |
| `more` | chuỗi[] (HTML) | có | Đoạn giải thích. Ít nhất 3 (FR-013: hơn bản cũ 1 đoạn). |
| `py`, `cpp` | code | có | Cặp so sánh Python và C++. |
| `dif` | chuỗi[] (HTML) | có | Khác biệt với Python. |
| `ana` | chuỗi (HTML) | có | Ví dụ đời thường. |
| `wg` | chuỗi | không | Khóa widget tương tác trong `W`. |
| `keys` | chuỗi[] (HTML) | có | Cần nhớ. |
| `table` | mảng | không | Bảng (bài 2). |
| `sig` | chuỗi[] (HTML) | từ bài 16 | Khi nào nhận ra. Ít nhất 3 dấu hiệu. |
| `cx` | chuỗi (HTML) | từ bài 16 | Độ phức tạp. |
| `ex2` | `{t, code, out}` | có (mới) | Ví dụ code mới (FR-013). `out` là kết quả chạy thật; chữ người dùng gõ viết `[[...]]\n` như `steps[].o`. |
| `err` | `[sai, đúng, giải thích][]` | có | Ít nhất 4 (FR-012). |
| `code` | code | có | Chương trình chạy từng dòng, hoàn chỉnh, biên dịch được. |
| `inp` | chuỗi | khi có `cin` | Dữ liệu vào mẫu cho `code`. |
| `steps` | `{l, d, s?, x?, o?}[]` | có | Các bước. `l` là dòng (đếm từ 1), `s` là bộ nhớ, `x` là biến bị xóa, `o` là phần in ra. Ghép mọi `o` phải bằng kết quả chạy thật. |
| `qz` | `[câu hỏi, đáp án[], chỉ số đúng, giải thích]` [] | có | Ít nhất 8 (FR-010). 4 đáp án. Lời giải thích nói được cả vì sao đáp án sai bị loại. |
| `exs` | `{t, sol, w, inp?}[]` | có (mới) | Ít nhất 4 bài tập, dễ tới khó (FR-011). `sol` là chương trình hoàn chỉnh. `w` là giải thích ngắn. |
| `ch` | `{t, hints[], sol, w, inp?, out?}` | có (mới) | Thử thách (FR-011a). Ít nhất 2 gợi ý. `inp`/`out` là test mẫu được kiểm chạy. |
| `ext` | `[tên, nơi đăng][]` | không | Bài luyện thêm ở trang ngoài (FR-020c). |
| `ex`, `sol` | chuỗi, code | cũ | Giữ để tương thích. Có `exs` thì không dùng nữa. |

**Kiểm tra hợp lệ** (`tools/check-code.js` và `tools/audit.js`):
- Đếm `qz` ≥ 8, `err` ≥ 4, `exs` ≥ 4, có `ch`. Từ bài 16 có `sig` (≥ 3) và `cx`.
- Mọi `steps[].l` nằm trong số dòng của `code`.
- Câu kiểm tra không có hai đáp án trùng nhau. `qz[i][2]` nằm trong khoảng 0–3.

## Câu luyện tập: phần tử của mảng `P`

| Trường | Kiểu | Ý nghĩa |
|---|---|---|
| `b` | số | Số bài (1–24). |
| `k` | `mc` \| `out` \| `fill` | Chọn đáp án, đoán kết quả, điền chỗ trống. |
| `q` | chuỗi | Câu hỏi. |
| `c` | code | Đoạn code (với `out`, `fill`). |
| `o`, `a` | chuỗi[], số | Đáp án và chỉ số đúng (với `mc`, `out`). |
| `ans` | chuỗi[] | Các cách điền được chấp nhận (với `fill`). |
| `w` | chuỗi | Giải thích. |

Ràng buộc: ít nhất 5 câu cho mỗi bài (FR-014), có ít nhất 1 câu `out` mỗi bài. Đáp án của câu
`out` phải khớp kết quả chạy thật (R4).

## Mục tra cứu: phần tử của mảng `CHEAT`

Một phần tử có 1 phần tử là tên nhóm. Một phần tử có nhiều phần tử là một dòng: Python, C++, ghi
chú. Thêm nhóm "Cấu trúc dữ liệu" (11–15) và "Thi HSG" (16–24) với các lệnh: `vector<vector<int>>`,
`struct`, `sort` có hàm so sánh, `lower_bound`, `map`, `set`, `multiset`, `pair`, `long long`,
`ios::sync_with_stdio`, `freopen`, `__gcd`, `queue`, `deque`.

## Tiến độ (trình duyệt)

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `cpp-done` | `{ [id bài]: 1 }` | Không đổi định dạng. Bài mới mặc định là chưa học. |
| `cpp-best` | số 0–100 | Phần trăm, nên vẫn đúng khi số câu đổi. |

## Danh sách lỗi: `specs/001-content-upgrade/bugs.md`

Mỗi dòng: mã (`B-01`…), nơi xảy ra, mô tả, mức độ (cao / vừa / thấp), trạng thái (đã sửa ở
commit nào / chưa sửa và lý do).

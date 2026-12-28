# Contract: đường dẫn và giao diện người học thấy

Đây là phần "giao diện công khai" của Cream. Mọi đợt nâng cấp MUST giữ đúng.

## Đường dẫn (hash)

| Đường dẫn | Trang | Ghi chú |
|---|---|---|
| `#trang-chu` (hoặc trống) | Trang chủ | |
| `#bai-hoc` | Lộ trình | Chia 3 nhóm: Nền tảng 1–10, Cấu trúc dữ liệu 11–15, Thuật toán thi HSG 16–24. |
| `#lo-trinh` | → `#bai-hoc` | Tên cũ, vẫn chạy. |
| `#chuan-bi` | Chuẩn bị | |
| `#bai-0` | → `#chuan-bi` | Tên cũ, vẫn chạy. |
| `#bai-1` … `#bai-24` | Bài học | `#bai-1`…`#bai-10` giữ nguyên nội dung cũ (chỉ thêm, không bớt). |
| `#tra-cuu` | Tra cứu | Tìm không dấu vẫn ra kết quả có dấu. |
| `#luyen-tap` | Luyện tập, mọi bài | |
| `#luyen-tap-N` | Luyện tập chỉ bài N | N từ 1 đến 24. N ngoài khoảng thì về Luyện tập mọi bài. |
| khác | Trang 404 | Có nút về Trang chủ. |

## Thứ tự mục trong trang bài

Mục lục ở đầu bài liệt kê đúng các mục có trong bài, theo thứ tự:

1. Hình dung (hình + giải thích)
2. Khi nào nhận ra (bài 16–24)
3. So với Python
4. Chạy từng dòng
5. Ví dụ (đời thường + ví dụ code mới)
6. Độ phức tạp (bài 16–24)
7. Lỗi hay gặp
8. Kiểm tra (≥ 8 câu, có nút "Làm lại")
9. Bài tập (≥ 4 bài, mỗi bài có lời giải ẩn)
10. Thử thách (gợi ý mở dần, rồi lời giải)
11. Luyện thêm (tên bài ở trang ngoài, không có link chép đề)

## Hành vi được giữ

- Bấm "Đánh dấu đã học" lưu vào `cpp-done`. Thanh tiến độ ghi "Đã xong X/24 bài".
- Thanh chuyển bài cuối trang: các ô từ bài 1 đến bài 24, cuối cùng là ô Luyện tập.
- Chữ bay xuống chỉ chạy một lần ở phần giới thiệu và ví dụ, không chạy lại khi cuộn ngược.
- Đáp án trắc nghiệm trộn thứ tự mỗi lần mở trang.

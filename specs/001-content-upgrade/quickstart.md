# Quickstart: kiểm chứng một đợt nâng cấp

Chạy sau mỗi đợt (R10), trước khi đưa lên `main`.

## Cần có

- Node 18 trở lên, Playwright và Chromium (có sẵn trên máy kiểm tra)
- g++ có hỗ trợ C++17

## 1. Kiểm code C++

```bash
node tools/check-code.js
```

Kết quả mong đợi: `0 lỗi`. Script biên dịch và chạy mọi chương trình hoàn chỉnh, so kết quả, và
đếm số câu, số bài tập theo [data-model.md](./data-model.md). Nếu có lỗi, script in tên bài, mục
và lý do.

## 2. Kiểm giao diện và chức năng

```bash
node tools/audit.js            # mọi trang, 360/390/1280px, sáng và tối
node tools/audit.js bai-17     # chỉ một trang
```

Kết quả mong đợi: không lỗi trang, không tràn ngang, không màu cấm, mọi chức năng trong
[contracts/ui-routes.md](./contracts/ui-routes.md) chạy được.

## 3. Thử tay trên điện thoại

Mở bản xem thử (artifact) trên iPhone. Chọn ít nhất một bài mới và một bài cũ, cuộn hết bài,
làm kiểm tra, mở một lời giải. Chủ dự án xác nhận không giật, không lỗi hình.

## 4. Đưa lên web

Chỉ khi chủ dự án đồng ý. Gộp vào `main`, đẩy lên, chờ Pages build xong, rồi so mã băm:

```bash
curl -s https://aliankarlin.github.io/cream/ | md5sum; md5sum index.html
```

Hai mã phải giống nhau. Ghi lại đợt vừa xong trong `bugs.md` hoặc ghi chú đợt.

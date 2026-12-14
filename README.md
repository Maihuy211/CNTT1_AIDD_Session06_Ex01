# Đặt phòng họp — Bài tập Session 06 (`app-b`)

Bài tập Session 06: **Cùng một lời giao, trước và sau khi có quy ước** (so sánh `app-a` không có quy ước và `app-b` có `AGENTS.md` + `docs/design/`).

## Thành phần nộp bài trong repository

- [AGENTS.md](AGENTS.md) — File quy ước dự án gồm 12 quyết định ngắn, cụ thể, kiểm được trên web.
- [docs/design/](docs/design/) — Hai ảnh thiết kế chuẩn (`rooms.png`, `my-bookings.png`).
- [comparison.md](comparison.md) — Bảng so sánh chi tiết 12 quyết định giữa Lượt A và Lượt B kèm bằng chứng kiểm thử và kết luận.
- [docs/screenshots/](docs/screenshots/) — Ảnh chụp các màn hình Lượt A và Lượt B đặt cạnh nhau.

## Chạy dự án cục bộ

Yêu cầu Node.js 22+ (sử dụng `node:sqlite` tích hợp sẵn).

```bash
npm install
npm run server   # API chạy tại http://localhost:5191
npm run dev      # Frontend chạy tại http://localhost:5190
npm run build    # Kiểm tra build production
```

## Xem nhanh ảnh so sánh Lượt A vs Lượt B

### Màn "Phòng họp"
![So sánh màn Phòng họp](docs/screenshots/compare-rooms.png)

### Màn "Lịch của tôi" (trước khi hủy)
![So sánh màn Lịch của tôi](docs/screenshots/compare-my-bookings.png)

### Sau khi hủy "Họp nhóm tuần" và tải lại trang (F5)
![So sánh sau khi hủy và tải lại trang](docs/screenshots/compare-after-cancel.png)

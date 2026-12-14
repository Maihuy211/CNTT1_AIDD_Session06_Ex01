# Quy ước dự án: Đặt phòng họp

Tham chiếu bố cục và phong cách hai màn mới tại `docs/design/rooms.png` và `docs/design/my-bookings.png`.

## Lệnh chạy và kiểm tra

- API backend: `npm run server` (chạy tại `http://localhost:5191`)
- Giao diện dev: `npm run dev` (chạy tại `http://localhost:5190`)
- Kiểm tra build: `npm run build`

## 12 quyết định quy ước (kiểm được trên web)

1. **Màu chủ đạo `#b3121b`**: Tên ứng dụng `Đặt phòng họp`, mục điều hướng đang chọn (chữ và gạch chân), các nút hành động chính (`Đặt phòng`, `Đặt phòng này`), và viền/chữ nút `Hủy lịch` dùng màu `#b3121b`.
2. **Điều hướng ba màn cố định**: Thanh điều hướng trên cùng luôn có ba mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; giữ nguyên chức năng đặt phòng trên màn `Đặt phòng` đã có.
3. **Định dạng ngày `DD/MM/YYYY` trên giao diện, `YYYY-MM-DD` trong dữ liệu**: Mọi ngày hiển thị cho người dùng viết theo dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); API và bảng SQLite `bookings.date` vẫn lưu dạng `YYYY-MM-DD` (ví dụ `2026-12-14`).
4. **Danh sách trình bày bằng thẻ, không dùng bảng**: Danh sách phòng ở `Phòng họp` và danh sách lịch ở `Lịch của tôi` đều hiển thị dạng lưới thẻ (card) xem được trên điện thoại, không dùng `<table>`.
5. **Màn `Phòng họp` theo `docs/design/rooms.png`**: Có bộ lọc chọn ngày (mặc định `14/12/2026`); mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: <n> người`, các khung giờ `HH:MM–HH:MM đã đặt` của ngày đang chọn (hoặc `Còn trống cả ngày` nếu không có lịch hoạt động), và nút `Đặt phòng này` chuyển sang màn `Đặt phòng` với phòng và ngày tương ứng được chọn sẵn.
6. **Hủy lịch đổi trạng thái, không xóa bản ghi**: Hủy lịch cập nhật trạng thái trong SQLite thành `cancelled` (không `DELETE`); lịch đã hủy vẫn hiện ở `Lịch của tôi` sau khi tải lại trang với nhãn `Đã hủy`, ẩn nút `Hủy lịch`, và không còn chặn đặt mới hay hiện là đã đặt ở màn `Phòng họp`.
7. **Hỏi xác nhận trước khi hủy lịch**: Bấm `Hủy lịch` phải mở bước hỏi xác nhận bằng tiếng Việt trước khi gửi yêu cầu hủy; chọn hủy bỏ thì lịch giữ nguyên `Đã đặt`.
8. **Màn `Lịch của tôi` theo `docs/design/my-bookings.png`**: Chỉ liệt kê lịch của `Nam`; mỗi thẻ gồm tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái (`Đã đặt` nền xanh nhạt hoặc `Đã hủy` nền xám nhạt), và nút viền đỏ `Hủy lịch` chỉ hiện khi trạng thái là `Đã đặt`.
9. **Toàn bộ giao diện và thông báo bằng tiếng Việt**: Mọi tiêu đề, nhãn, nút bấm, hộp xác nhận và thông báo thành công/lỗi đều viết tiếng Việt.
10. **Không thêm, sửa, xóa phòng họp**: Không tạo giao diện hay endpoint thêm, chỉnh sửa hoặc xóa phòng họp.
11. **Một người dùng thử `Nam`, chưa làm đăng nhập**: Không tạo màn hình đăng nhập, đăng xuất hay chuyển đổi người dùng; mọi thao tác mặc định dùng người dùng `Nam`.
12. **Không chép dữ liệu giả từ mockup**: Chỉ dùng dữ liệu thật từ SQLite (`server/db.js`); không đưa dữ liệu minh họa trong ảnh thiết kế (như `"Ôn tập sprint"`) vào mã nguồn hoặc cơ sở dữ liệu.

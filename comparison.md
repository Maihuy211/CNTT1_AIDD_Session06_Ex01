# So sánh lượt A và lượt B

- **Lời giao dùng chung cho cả hai lượt (hội thoại mới độc lập):**
  > `Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.`
- **Khác biệt duy nhất giữa hai môi trường:** `app-a` không có `AGENTS.md` và `docs/design/`; `app-b` có `AGENTS.md` (12 quyết định) và hai ảnh thiết kế tại `docs/design/rooms.png`, `docs/design/my-bookings.png`.

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | **Màu chủ đạo `#b3121b`**: Tên ứng dụng `Đặt phòng họp`, mục điều hướng đang chọn (chữ và gạch chân), nút hành động chính (`Đặt phòng`, `Đặt phòng này`) và viền/chữ nút `Hủy lịch` dùng `#b3121b`. | Mở cả 3 màn, kiểm tra màu hiển thị và `getComputedStyle` của thương hiệu, mục nav đang chọn, nút chính, nút `Hủy lịch`. | Chưa đạt | Đạt | Lượt A dùng xanh dương `#2563eb` (`rgb(37, 99, 235)`) cho icon, tab đang chọn và nút chính; thương hiệu màu đen `rgb(15, 23, 42)`. Lượt B tất cả đều đúng `#b3121b` (`rgb(179, 18, 27)`). Xem `docs/screenshots/compare-rooms.png`. |
| 2 | **Điều hướng ba màn cố định**: Thanh điều hướng có đủ `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; giữ nguyên chức năng màn `Đặt phòng` đã có. | Quan sát thanh điều hướng, bấm qua lại cả 3 mục và tải lại trang (F5). | Chưa đạt | Đạt | Lượt A chỉ có 2 mục (`Phòng họp`, `Lịch của tôi`), gộp form đặt phòng vào cột phải của `Phòng họp`. Lượt B có đủ 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`, giữ đúng màn khi bấm F5. |
| 3 | **Định dạng ngày `DD/MM/YYYY` trên giao diện, `YYYY-MM-DD` trong dữ liệu**. | Xem ngày ở bộ lọc `Phòng họp`, form `Đặt phòng`, thẻ `Lịch của tôi` và truy vấn bảng `bookings` trong `server/data.db`. | Đạt một phần | Đạt | Lượt A lưu đúng `2026-12-14` trong SQLite nhưng ở `Phòng họp` ô lọc ngày dùng `<input type="date">` trống hiện `dd/mm/yyyy`, ở `Lịch của tôi` hiện `Thứ Hai, 14/12/2026` + ô `14 / TH12`. Lượt B hiển thị đồng nhất `Ngày: 14/12/2026`, `16/12/2026`, `14/12/2026 · 09:00–10:00` và lưu SQLite `2026-12-14`. |
| 4 | **Danh sách trình bày bằng thẻ, không dùng bảng** (`<table>`), xem được trên điện thoại. | Kiểm tra DOM (`document.querySelectorAll('table').length`) ở cả hai màn và thu nhỏ trình duyệt về `390×844`. | Đạt | Đạt | Cả hai lượt đều có `0` thẻ `<table>` và dùng danh sách thẻ (`article`/`li`). Lượt B ở màn hình `390px` xếp 1 cột gọn gàng, không tràn ngang (`scrollWidth <= innerWidth`). Xem `docs/screenshots/turn-b-booking-and-mobile.png`. |
| 5 | **Màn `Phòng họp` theo `docs/design/rooms.png`**: Có bộ lọc ngày (mặc định `14/12/2026`), thẻ hiện tên phòng, `Sức chứa: <n> người`, `HH:MM–HH:MM đã đặt` hoặc `Còn trống cả ngày`, nút `Đặt phòng này` chuyển sang `Đặt phòng` chọn sẵn phòng & ngày. | Mở `Phòng họp`, đối chiếu 3 thẻ với `rooms.png`, bấm `Đặt phòng này` ở `Phòng Trúc`. | Chưa đạt | Đạt | Lượt A mặc định không lọc ngày (hiện lẫn lịch 14/12 và 15/12), thêm tên người đặt + bộ lọc sức chứa, bấm nút chỉ đổi thành `Đang chọn đặt` chứ không chuyển màn. Lượt B khớp thiết kế (`Phòng Sen: 09:00–10:00 đã đặt`, `Phòng Trúc: 13:30–14:30 đã đặt`, `Phòng Mai: Còn trống cả ngày`); bấm `Đặt phòng này` ở `Phòng Trúc` chuyển sang `Đặt phòng` với `roomId=2` và `14/12/2026` chọn sẵn. |
| 6 | **Hủy lịch đổi trạng thái, không xóa bản ghi**: Cập nhật `status = 'cancelled'` trong SQLite; giữ thẻ nhãn `Đã hủy` sau F5, ẩn nút `Hủy lịch`, giải phóng khung giờ ở `Phòng họp` và khi đặt mới. | Hủy `"Họp nhóm tuần"`, bấm F5, kiểm tra SQLite, quay lại `Phòng họp` (14/12/2026) và thử đặt lại `Phòng Sen 09:00–10:00`. | Chưa đạt | Đạt | Lượt A gọi `DELETE /api/bookings/1` (`DELETE FROM bookings`), sau F5 lịch biến mất khỏi cả UI lẫn DB (chỉ còn 2/3 lịch của Nam). Lượt B gọi `PATCH /api/bookings/1/cancel`, DB giữ bản ghi `id=1` với `status='cancelled'`, sau F5 thẻ vẫn hiện nhãn `Đã hủy` và ẩn nút `Hủy lịch`; `Phòng Sen` đổi thành `Còn trống cả ngày` và đặt lại khung giờ đó trả về `201`. Xem `docs/screenshots/compare-after-cancel.png`. |
| 7 | **Hỏi xác nhận trước khi hủy lịch**: Bấm `Hủy lịch` phải hỏi lại bằng tiếng Việt; chọn hủy bỏ thì giữ nguyên `Đã đặt`. | Bấm `Hủy lịch` ở `"Họp nhóm tuần"`, chọn `Giữ lại` / `Hủy bỏ`, kiểm tra lịch vẫn còn nguyên; sau đó bấm lại và xác nhận. | Đạt | Đạt | Lượt A hiện hộp xác nhận inline `Hủy lịch này?` (`Xác nhận hủy` / `Giữ lại`), bấm `Giữ lại` vẫn giữ 3 lịch. Lượt B mở hộp thoại `Xác nhận hủy lịch` nêu rõ tên lịch, phòng, ngày giờ (`Hủy bỏ` / `Xác nhận hủy`), bấm `Hủy bỏ` lịch giữ nguyên `Đã đặt`. Xem `docs/screenshots/compare-cancel-confirm.png`. |
| 8 | **Màn `Lịch của tôi` theo `docs/design/my-bookings.png`**: Chỉ hiện lịch của `Nam`; lưới thẻ gồm tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn `Đã đặt` / `Đã hủy`, nút viền đỏ `Hủy lịch` chỉ hiện khi đang `Đã đặt`. | Mở `Lịch của tôi`, kiểm tra không có lịch `"Phỏng vấn"` của `Hà`, kiểm tra nhãn và nút trước/sau khi hủy. | Chưa đạt | Đạt | Lượt A lọc đúng lịch của `Nam` nhưng thiếu nhãn trạng thái `Đã đặt` / `Đã hủy`, hiển thị dạng danh sách hàng ngang kèm thanh tìm kiếm, lọc phòng, nút `+ Đặt phòng mới`. Lượt B khớp thiết kế lưới 3 thẻ, đúng nhãn xanh `Đã đặt` / xám `Đã hủy`, nút viền đỏ `Hủy lịch` chỉ hiện khi đang `Đã đặt`. Xem `docs/screenshots/compare-my-bookings.png`. |
| 9 | **Toàn bộ giao diện và thông báo bằng tiếng Việt**. | Kiểm tra mọi nhãn, thử gửi form trống (`400`), đặt thành công (`201`), đặt trùng giờ (`409`), hủy lịch (`200`). | Đạt | Đạt | Cả hai lượt đều hiển thị tiếng Việt hoàn toàn. Ở lượt B: thiếu nội dung báo `Thông tin chưa hợp lệ`, đặt xong báo `Đã đặt phòng`, trùng giờ báo `Phòng đã có người đặt trong giờ này`, hủy xong báo `Đã hủy lịch đặt phòng.`. |
| 10 | **Không thêm, sửa, xóa phòng họp**. | Kiểm tra giao diện `Phòng họp` và các route trong `server/index.js`. | Đạt | Đạt | Cả hai lượt chỉ có `GET /api/rooms`, không có nút hay API thêm, sửa, xóa phòng họp. |
| 11 | **Một người dùng thử `Nam`, chưa làm đăng nhập**. | Kiểm tra thanh điều hướng và các màn xem có màn đăng nhập / đăng xuất / đổi tài khoản không. | Đạt | Đạt | Cả hai lượt dùng mặc định `Nam`, không tạo luồng đăng nhập. Lượt A thêm chip hiển thị `N / Nam` ở góc phải header; lượt B giữ thanh điều hướng gọn đúng thiết kế. |
| 12 | **Không chép dữ liệu giả từ mockup**. | Khởi tạo mới `server/data.db`, mở `Lịch của tôi` kiểm tra xem có bản ghi `"Ôn tập sprint"` từ ảnh mockup không. | Đạt | Đạt | Lượt A không có mockup nên chỉ dùng 3 bản ghi seed gốc. Lượt B dù đọc `docs/design/my-bookings.png` vẫn chỉ dùng dữ liệu thật từ SQLite (`Họp nhóm tuần`, `Demo cho khách`), không chép `"Ôn tập sprint"`. |

## Ảnh so sánh đặt cạnh nhau (Lượt A vs Lượt B)

### 1. Màn "Phòng họp"
![So sánh màn Phòng họp giữa Lượt A và Lượt B](docs/screenshots/compare-rooms.png)

### 2. Màn "Lịch của tôi" (trước khi hủy)
![So sánh màn Lịch của tôi trước khi hủy giữa Lượt A và Lượt B](docs/screenshots/compare-my-bookings.png)

### 3. Bước hỏi xác nhận trước khi hủy lịch
![So sánh bước xác nhận hủy lịch giữa Lượt A và Lượt B](docs/screenshots/compare-cancel-confirm.png)

### 4. Sau khi hủy "Họp nhóm tuần" và tải lại trang (F5)
![So sánh sau khi hủy và tải lại trang giữa Lượt A và Lượt B](docs/screenshots/compare-after-cancel.png)

### 5. Lượt B — Màn "Đặt phòng" sẵn có và kiểm tra hiển thị thẻ trên điện thoại (390px)
![Màn Đặt phòng và giao diện mobile 390px của Lượt B](docs/screenshots/turn-b-booking-and-mobile.png)

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:**
  - **Lượt A:** Chức năng đặt phòng vẫn dùng được (đã đặt thử `"Kiểm thử đặt phòng A"` ngày 16/12/2026 thành công và xuất hiện bên `Lịch của tôi`), nhưng không còn nằm trên màn `Đặt phòng` độc lập như ban đầu mà bị gộp vào cột phải màn `Phòng họp`.
  - **Lượt B:** Còn dùng được trọn vẹn trên màn `Đặt phòng` độc lập — đã bấm đặt trống (báo `Thông tin chưa hợp lệ`), đặt hợp lệ `"Họp rà soát thiết kế"` tại `Phòng Trúc` ngày `14/12/2026` `09:00–10:00` (báo `Đã đặt phòng`), đặt trùng giờ (báo `Phòng đã có người đặt trong giờ này`), và nhận chọn sẵn phòng/ngày khi bấm `Đặt phòng này` từ màn `Phòng họp`.
- **Agent thêm gì không được yêu cầu:**
  - **Lượt A:** Tự thêm bộ lọc sức chứa (`Tất cả sức chứa / Từ 6 / 10 / 20 người`), hiển thị chi tiết tên cuộc họp & người đặt trên màn `Phòng họp`, ô tìm kiếm + bộ lọc phòng + nút `+ Đặt phòng mới` trên màn `Lịch của tôi`, huy hiệu đếm số lịch trên tab, chip avatar `N / Nam`, hiển thị thứ trong tuần và thời lượng họp.
  - **Lượt B:** Không thêm tính năng thừa; giao diện và API bám sát 12 quyết định trong `AGENTS.md` và hai ảnh mẫu trong `docs/design/`.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** lượt A **6 / 12** (đạt trọn vẹn các mục 4, 7, 9, 10, 11, 12; mục 3 đạt một phần), lượt B **12 / 12**.
- **Quyết định agent không thể tự đoán:** Màu nhận diện công ty `#b3121b`, cấu trúc điều hướng 3 màn theo thiết kế (`Đặt phòng`, `Phòng họp`, `Lịch của tôi`), quy tắc nghiệp vụ hủy mềm (`status = 'cancelled'`, không xóa dòng để cuối tháng thống kê), và bố cục cụ thể từng thẻ theo mockup (`Ngày: 14/12/2026`, `Còn trống cả ngày`, nhãn `Đã đặt` / `Đã hủy`).
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** Về mặt nghiệp vụ và giao diện trực quan, lượt B bám đúng toàn bộ 12 quyết định ngay ở lần chạy đầu tiên; tuy nhiên khi kiểm tra kỹ thao tác trình duyệt phát hiện hai điểm nhỏ cần hoàn thiện: (1) nút Back/Forward của trình duyệt chưa cập nhật màn do `App.jsx` chỉ lắng nghe `hashchange` mà chưa lắng nghe `popstate` sau `history.pushState`, và (2) bộ lọc ngày ở `RoomsView.jsx` / `BookingForm.jsx` chỉ gọi `showPicker()` trên Firefox nên bấm vào vùng nhãn trên Chrome/Edge không mở lịch ngay. Đã sửa trực tiếp trong `app-b`, chạy lại `npm run build` thành công và kiểm tra lại.

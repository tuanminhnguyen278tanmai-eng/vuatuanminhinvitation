# Website thiệp mời chụp ảnh lớp 12A3

## 1. Chỉnh thông tin trước khi đăng

Mở `script.js` bằng Notepad hoặc VS Code.

### Danh sách khách mời
Tìm `ALLOWED_GUESTS` và thay bằng tên thật. Ví dụ:

```js
const ALLOWED_GUESTS = [
  "Nguyễn Tuấn Minh",
  "Trần Minh Anh",
  "Lê Hoàng Nam"
];
```

Có thể nhập tên có dấu hoặc không dấu. Tên được so sánh không phân biệt chữ hoa/thường và dấu tiếng Việt.

### Thông tin buổi chụp
Sửa phần `EVENT`:

```js
const EVENT = {
  date: "20/12/2026",
  time: "06:30",
  location: "Sân trường",
  dress: "Đồng phục lớp"
};
```

Trong `index.html`, bạn cũng có thể thay `CLASS OF 2027`, `VŨNG TÀU`, và các dòng chữ theo ý muốn.

## 2. Chạy thử trên máy tính

- Giải nén file ZIP.
- Mở thư mục `12a3-invitation`.
- Nhấp đúp `index.html` để mở bằng Chrome.
- Thử nhập tên có trong `ALLOWED_GUESTS`, sau đó nhấn nút kiểm tra và chạm phong bì.

## 3. Đưa website lên Netlify

Cách nhanh nhất:

1. Truy cập https://app.netlify.com/ và đăng nhập/đăng ký.
2. Trong trang quản lý Netlify, chọn **Add new site** → **Deploy manually** (có thể hiển thị là kéo-thả).
3. Giải nén ZIP trên máy tính.
4. Kéo **cả thư mục chứa `index.html`, `style.css`, `script.js`** vào vùng deploy của Netlify. Nếu Netlify không nhận thư mục, hãy kéo các file bên trong thư mục vào vùng deploy.
5. Chờ deploy hoàn tất. Netlify sẽ cấp cho bạn một đường link dạng `https://ten-ngau-nhien.netlify.app`.
6. Vào **Site configuration** → **Change site name** để đổi phần tên link nếu tên đó còn trống.

Sau khi chỉnh sửa nội dung, kéo-thả lại thư mục đã cập nhật để deploy phiên bản mới.

## 4. Lưu ý về kiểm tra tên và phản hồi

Đây là website tĩnh chạy hoàn toàn trên trình duyệt. Danh sách tên trong `script.js` có thể được người khác xem bằng cách mở mã nguồn, nên nó chỉ phù hợp để tạo trải nghiệm mời vui vẻ, không dùng để bảo vệ thông tin riêng tư.

Hai nút tham gia/từ chối hiện chỉ hiển thị lời xác nhận trên màn hình, **chưa gửi dữ liệu về cho ban tổ chức**. Muốn tổng hợp phản hồi thực tế, cần kết nối thêm một dịch vụ biểu mẫu hoặc cơ sở dữ liệu.

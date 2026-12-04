# BÀI 4: XÂY DỰNG WEB VỚI NỀN TẢNG EXPRESS (EXPRESS FRAMEWORK)

## 1. Thông tin sinh viên

- **Họ và tên:** Lê Ngọc Khôi
- **Mã sinh viên:** CDCNTT18B16
- **Bài thực hành:** Bài 4 – Xây dựng web với nền tảng Express
- **Ngôn ngữ lập trình:** JavaScript
- **Framework:** Express.js
- **Môi trường phát triển:** Visual Studio Code

---

## 2. Giới thiệu

Bài thực hành giúp làm quen với Express.js – một framework của Node.js được sử dụng để xây dựng ứng dụng web.

Thông qua bài thực hành, sinh viên tìm hiểu cách khởi tạo ứng dụng Express, định tuyến (Routing), sử dụng Middleware, xây dựng giao diện bằng Pug, xử lý lỗi và tổ chức ứng dụng theo mô hình MVC.

## 3. Công nghệ sử dụng

- **Node.js:** Môi trường chạy JavaScript phía máy chủ.
- **Express.js:** Framework xây dựng ứng dụng web.
- **Pug:** Template Engine hỗ trợ tạo giao diện.
- **Body-parser:** Hỗ trợ xử lý dữ liệu gửi từ biểu mẫu.
- **HTML/CSS:** Xây dựng và trang trí giao diện.
- **Visual Studio Code:** Trình soạn thảo mã nguồn.

## 4. Nội dung thực hành

### Phần 1: Xây dựng ứng dụng Express đầu tiên

**Mục tiêu:**
- Khởi tạo dự án Node.js.
- Cài đặt Express.
- Tạo máy chủ Express đầu tiên.
- Xây dựng route trang chủ trả về nội dung `Hello, Express!`.

**Các lệnh thực hiện:**

```bash
npm init -y
npm install express
node app.js
```

**Kết quả:** Ứng dụng Express chạy tại cổng 3000 và hiển thị nội dung trang chủ.

**Ảnh minh chứng:**

![Express Terminal](images/01-Express/01-express-terminal.png)

*Hình 1.1: Khởi chạy máy chủ Express trên Terminal.*

![Express Home](images/01-Express/02-express-home.png)

*Hình 1.2: Giao diện ứng dụng Express đầu tiên.*

---

### Phần 2: Routing trong Express

**Mục tiêu:**

Tìm hiểu cách định tuyến trong Express để xử lý các yêu cầu HTTP khác nhau.

**Các route được xây dựng:**

| Đường dẫn | Chức năng |
|---|---|
| `/` | Trang chủ |
| `/about` | Trang giới thiệu |
| `/users?name=...` | Hiển thị lời chào theo tên |
| Đường dẫn không tồn tại | Hiển thị thông báo 404 |

**Kết quả:** Ứng dụng có thể điều hướng giữa các trang và xử lý trường hợp không tìm thấy đường dẫn.

**Ảnh minh chứng:**

![Route Home](images/02-Route/01-route-home.png)

*Hình 2.1: Trang chủ.*

![Route About](images/02-Route/02-route-about.png)

*Hình 2.2: Trang giới thiệu.*

![Route Users](images/02-Route/03-route-users.png)

*Hình 2.3: Trang người dùng và xử lý query parameter.*

![Route 404](images/02-Route/04-route-404.png)

*Hình 2.4: Xử lý đường dẫn không tồn tại.*

![Route Terminal](images/02-Route/05-route-terminal.png)

*Hình 2.5: Máy chủ Routing đang hoạt động.*

---

### Phần 3: Middleware trong Express

**Mục tiêu:**

Tìm hiểu cách sử dụng Middleware để xử lý yêu cầu trước khi chuyển đến route.

**Nội dung thực hiện:**

- Tạo Middleware ghi nhận yêu cầu từ người dùng.
- Sử dụng `req.url` để lấy đường dẫn được truy cập.
- Sử dụng `next()` để chuyển quyền xử lý đến Middleware hoặc route tiếp theo.
- Hiển thị thông báo chào mừng tại trang chủ.

**Kết quả:** Khi người dùng truy cập ứng dụng, Terminal ghi lại địa chỉ yêu cầu.

**Ảnh minh chứng:**

![Middleware Home](images/03-Middleware/01-middleware-home.png)

*Hình 3.1: Giao diện ứng dụng Middleware.*

![Middleware Terminal](images/03-Middleware/02-middleware-terminal.png)

*Hình 3.2: Terminal ghi nhận yêu cầu truy cập.*

---

### Phần 4: Sử dụng Pug Template Engine

**Mục tiêu:**

Tìm hiểu cách sử dụng Pug để xây dựng và hiển thị giao diện trong ứng dụng Express.

**Nội dung thực hiện:**

- Cài đặt Pug.
- Cấu hình Pug làm Template Engine cho Express.
- Tạo thư mục `views`.
- Tạo file `index.pug`.
- Sử dụng `res.render()` để hiển thị giao diện và truyền dữ liệu vào template.

**Lệnh cài đặt:**

```bash
npm install pug
```

**Kết quả:** Ứng dụng sử dụng Pug để tạo và hiển thị trang chủ.

**Ảnh minh chứng:**

![Pug Home](images/04-Pug/01-pug-home.png)

*Hình 4.1: Giao diện được xây dựng bằng Pug.*

![Pug Terminal](images/04-Pug/02-pug-terminal.png)

*Hình 4.2: Terminal chạy ứng dụng Pug.*

---

### Phần 5: Error Handling trong Express

**Mục tiêu:**

Tìm hiểu cách kiểm tra dữ liệu đầu vào và xử lý lỗi trong ứng dụng Express.

**Nội dung thực hiện:**

Xây dựng ứng dụng thực hiện phép chia hai số thông qua biểu mẫu.

Các trường hợp được xử lý:

- Người dùng nhập dữ liệu không phải số.
- Người dùng không nhập dữ liệu hợp lệ.
- Người dùng thực hiện phép chia cho 0.
- Phép chia hợp lệ và trả về kết quả.

**Kết quả:**

Ứng dụng kiểm tra dữ liệu trước khi thực hiện phép chia. Nếu dữ liệu không hợp lệ, hệ thống trả về lỗi với mã trạng thái HTTP 400. Nếu dữ liệu hợp lệ, hệ thống hiển thị kết quả phép chia.

**Ảnh minh chứng:**

![Error Form](images/05-ErrorHandling/01-error-form.png)

*Hình 5.1: Biểu mẫu nhập hai số để thực hiện phép chia.*

![Error Result](images/05-ErrorHandling/02-error-result.png)

*Hình 5.2: Kết quả phép chia hợp lệ.*

![Error Invalid Input](images/05-ErrorHandling/03-error-invalid-input.png)

*Hình 5.3: Thông báo khi dữ liệu đầu vào không hợp lệ.*

![Error Terminal](images/05-ErrorHandling/04-error-terminal.png)

*Hình 5.4: Terminal chạy ứng dụng Error Handling.*

---

### Phần 6: Xây dựng ứng dụng Calculator theo mô hình MVC

**Mục tiêu:**

Áp dụng mô hình MVC (Model – View – Controller) để tổ chức mã nguồn và xây dựng ứng dụng máy tính bằng Express.

**Cấu trúc MVC:**

- **Model:** Xử lý các phép tính.
- **View:** Hiển thị giao diện máy tính bằng Pug.
- **Controller:** Tiếp nhận yêu cầu, gọi Model và truyền dữ liệu đến View.

**Các chức năng:**

- Phép cộng.
- Phép trừ.
- Phép nhân.
- Phép chia.
- Kiểm tra dữ liệu đầu vào.
- Xử lý trường hợp chia cho 0.
- Hiển thị kết quả và thông báo lỗi.

**Cấu trúc thư mục:**

```text
my-express-app/
├── app.js
├── controllers/
│   └── calculatorController.js
├── models/
│   └── calculatorModel.js
├── views/
│   └── calculator.pug
└── public/
    └── styles.css
```

**Kết quả:** Hoàn thành ứng dụng máy tính với giao diện trực quan, các phép tính hoạt động và mã nguồn được tổ chức theo mô hình MVC.

**Ảnh minh chứng:**

![Calculator Home](images/06-MVC-Calculator/01-calculator-home.png)

*Hình 6.1: Giao diện chính của ứng dụng Calculator.*

![Calculator Addition](images/06-MVC-Calculator/02-calculator-add.png)

*Hình 6.2: Chức năng phép cộng.*

![Calculator Subtraction](images/06-MVC-Calculator/03-calculator-subtract.png)

*Hình 6.3: Chức năng phép trừ.*

![Calculator Multiplication](images/06-MVC-Calculator/04-calculator-multiply.png)

*Hình 6.4: Chức năng phép nhân.*

![Calculator Division](images/06-MVC-Calculator/05-calculator-divide.png)

*Hình 6.5: Chức năng phép chia.*

![Calculator Error](images/06-MVC-Calculator/06-calculator-error.png)

*Hình 6.6: Xử lý lỗi khi nhập dữ liệu không hợp lệ.*

![Calculator Terminal](images/06-MVC-Calculator/07-calculator-terminal.png)

*Hình 6.7: Terminal chạy ứng dụng Calculator MVC.*

---

## 5. Cách cài đặt và chạy chương trình

### Bước 1: Cài đặt các thư viện

Mở Terminal tại thư mục dự án và thực hiện:

```bash
npm install express pug body-parser
```

### Bước 2: Chạy từng phần thực hành

Các ứng dụng sử dụng chung cổng 3000. Vì vậy, cần dừng ứng dụng hiện tại bằng `Ctrl + C` trước khi chạy phần tiếp theo.

| Phần | Lệnh chạy |
|---|---|
| Express đầu tiên | `node app.js` |
| Routing | `node express_route.js` |
| Middleware | `node express_middleware.js` |
| Pug | `node express_pug.js` |
| Error Handling | `node express_errorhandling.js` |
| MVC Calculator | `cd my-express-app` rồi chạy `node app.js` |

### Bước 3: Truy cập ứng dụng

Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

Đối với phần MVC, cần chạy lệnh từ bên trong thư mục `my-express-app`.

---

## 6. Kết luận

Sau khi hoàn thành bài thực hành, sinh viên đã tìm hiểu và vận dụng được các kiến thức cơ bản về Express.js:

- Biết cách khởi tạo và chạy ứng dụng Express.
- Biết cách xây dựng và quản lý các route.
- Hiểu cách sử dụng Middleware.
- Biết cách sử dụng Pug Template Engine.
- Biết cách kiểm tra dữ liệu và xử lý lỗi.
- Hiểu và áp dụng mô hình MVC trong ứng dụng thực tế.

Qua bài thực hành, sinh viên có thêm kiến thức nền tảng để tiếp tục học tập và phát triển các ứng dụng web bằng Node.js và Express.js.

---

**Sinh viên thực hiện: Lê Ngọc Khôi**

**Mã sinh viên: CDCNTT18B16**
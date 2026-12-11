
# Bài 05. Xây dựng website quản lý thư viện

## 1. Thông tin sinh viên

- **Họ và tên:** Lê Ngọc Khôi
- **MSSV:** CDCNTT18B16
- **Môn học:** NodeJS
- **Tên ứng dụng:** KHOI OCEAN LIBRARY
- **GitHub:** https://github.com/lengockhoi-0601/NodeJS/tree/main/Bai04/Bt05
- **Website:** https://khoi-library.onrender.com/

---

## 2. Giới thiệu đề tài

Xây dựng website quản lý thư viện bằng Node.js và Express, áp dụng mô hình MVC (Model - View - Controller) nhằm quản lý thông tin sách một cách khoa học, thuận tiện và hiệu quả.

Website cho phép người dùng xem danh sách sách, xem chi tiết, thêm sách, chỉnh sửa, xóa và tìm kiếm sách trong thư viện.

Ứng dụng được thiết kế với phong cách đại dương mang tên **KHOI OCEAN LIBRARY**, lấy cảm hứng từ vẻ đẹp biển Nha Trang, kết hợp giao diện hiện đại, hình ảnh bìa sách và bố cục trực quan.

---

## 3. Công nghệ sử dụng

| Công nghệ | Mục đích sử dụng |
|---|---|
| Node.js | Xây dựng môi trường chạy JavaScript phía server |
| Express.js | Xây dựng web server và xử lý định tuyến |
| EJS | Template Engine hiển thị dữ liệu động |
| HTML5 | Xây dựng cấu trúc giao diện |
| CSS3 | Thiết kế giao diện và Responsive |
| JavaScript | Xử lý tương tác phía client |
| JSON | Lưu trữ dữ liệu sách |
| Nodemon | Tự động khởi động lại server khi thay đổi code |
| Font Awesome | Hiển thị biểu tượng |
| Google Fonts | Thiết kế kiểu chữ |
| GitHub | Quản lý và lưu trữ mã nguồn |
| Render | Triển khai website trực tuyến |

---

## 4. Cấu trúc thư mục dự án

```text
Bt05/
├── controllers/
│   └── bookController.js
├── data/
│   └── books.json
├── images/
│   └── Các ảnh minh chứng
├── middleware/
│   ├── logger.js
│   └── errorHandler.js
├── models/
│   └── bookModel.js
├── public/
│   ├── assets/
│   │   ├── books/
│   │   │   ├── S001.jpg
│   │   │   ├── S002.jpg
│   │   │   ├── S003.jpg
│   │   │   ├── S004.jpg
│   │   │   ├── S005.jpg
│   │   │   ├── S006.jpg
│   │   │   ├── S007.jpg
│   │   │   ├── S008.jpg
│   │   │   ├── S009.jpg
│   │   │   └── S010.jpg
│   │   ├── logo.svg
│   │   ├── ocean-day.jpg
│   │   └── ocean-night.jpg
│   ├── style.css
│   └── script.js
├── routes/
│   └── bookRoutes.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── sidebar.ejs
│   │   └── footer.ejs
│   ├── index.ejs
│   ├── detail.ejs
│   ├── add.ejs
│   ├── edit.ejs
│   └── error.ejs
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

---

## 5. Mô hình MVC

Ứng dụng được xây dựng theo mô hình MVC nhằm phân chia trách nhiệm giữa các thành phần, giúp mã nguồn dễ quản lý, bảo trì và mở rộng.

### 5.1. Model

File `models/bookModel.js` đảm nhiệm:

- Đọc dữ liệu từ file `books.json`.
- Lấy danh sách sách.
- Tìm sách theo mã sách.
- Thêm sách mới.
- Cập nhật thông tin sách.
- Xóa sách.
- Tìm kiếm sách.
- Ghi dữ liệu vào file JSON.

### 5.2. View

Thư mục `views` sử dụng EJS để xây dựng giao diện:

- `index.ejs`: Hiển thị danh sách sách.
- `detail.ejs`: Hiển thị thông tin chi tiết sách.
- `add.ejs`: Biểu mẫu thêm sách.
- `edit.ejs`: Biểu mẫu chỉnh sửa sách.
- `error.ejs`: Hiển thị trang lỗi.
- `partials/`: Chứa các thành phần giao diện dùng chung.

### 5.3. Controller

File `controllers/bookController.js` đảm nhiệm:

- Tiếp nhận yêu cầu từ người dùng.
- Xử lý nghiệp vụ quản lý sách.
- Kiểm tra dữ liệu đầu vào.
- Gọi Model để thao tác dữ liệu.
- Truyền dữ liệu đến View.
- Sắp xếp danh sách theo mã sách.
- Xử lý các trường hợp không tìm thấy sách.

### 5.4. Routes

File `routes/bookRoutes.js` định nghĩa các đường dẫn của ứng dụng.

| Method | Đường dẫn | Chức năng |
|---|---|---|
| GET | `/` | Chuyển hướng đến danh sách sách |
| GET | `/books` | Hiển thị danh sách sách |
| GET | `/books?keyword=...` | Tìm kiếm sách |
| GET | `/books/add` | Hiển thị biểu mẫu thêm sách |
| POST | `/books/add` | Xử lý thêm sách |
| GET | `/books/:id` | Xem chi tiết sách |
| GET | `/books/edit/:id` | Hiển thị biểu mẫu chỉnh sửa |
| POST | `/books/edit/:id` | Cập nhật thông tin sách |
| POST | `/books/delete/:id` | Xóa sách |

### 5.5. Luồng xử lý

```text
Người dùng
    ↓
Routes
    ↓
Controller
    ↓
Model ↔ books.json
    ↓
Controller
    ↓
View (EJS)
    ↓
Trình duyệt
```

---

## 6. Dữ liệu quản lý sách

Dữ liệu được lưu trữ trong file `data/books.json`.

Mỗi quyển sách bao gồm các thuộc tính:

| Thuộc tính | Ý nghĩa |
|---|---|
| id | Mã sách |
| title | Tên sách |
| author | Tác giả |
| category | Thể loại |
| year | Năm xuất bản |
| quantity | Số lượng |

Ví dụ dữ liệu một quyển sách:

```json
{
    "id": "S001",
    "title": "Ông già và biển cả",
    "author": "Ernest Hemingway",
    "category": "Văn học",
    "year": 1952,
    "quantity": 5
}
```

### Danh sách dữ liệu ban đầu

| Mã sách | Tên sách | Tác giả | Thể loại | Năm xuất bản | Số lượng |
|---|---|---|---|---|---:|
| S001 | Ông già và biển cả | Ernest Hemingway | Văn học | 1952 | 5 |
| S002 | Hai vạn dặm dưới biển | Jules Verne | Phiêu lưu | 1870 | 8 |
| S003 | Đảo giấu vàng | Robert Louis Stevenson | Phiêu lưu | 1883 | 4 |
| S004 | Mắt biếc | Nguyễn Nhật Ánh | Văn học | 1990 | 6 |
| S005 | Cho tôi xin một vé đi tuổi thơ | Nguyễn Nhật Ánh | Văn học | 2008 | 7 |
| S006 | Nhà giả kim | Paulo Coelho | Tiểu thuyết | 1988 | 3 |
| S007 | Đắc nhân tâm | Dale Carnegie | Kỹ năng sống | 1936 | 5 |
| S008 | Atomic Habits | James Clear | Kỹ năng sống | 2018 | 4 |
| S009 | Clean Code | Robert C. Martin | Công nghệ | 2008 | 6 |
| S010 | Eloquent JavaScript | Marijn Haverbeke | Công nghệ | 2011 | 2 |

Thống kê dữ liệu ban đầu:

- Tổng số đầu sách: 10.
- Tổng số thể loại: 5.
- Tổng số lượng sách: 50.

---

## 7. Các chức năng của website

### 7.1. Chức năng chính

- Hiển thị danh sách sách.
- Xem thông tin chi tiết từng quyển sách.
- Thêm sách mới.
- Chỉnh sửa thông tin sách.
- Xóa sách.
- Tìm kiếm theo mã sách, tên sách, tác giả và thể loại.
- Kiểm tra tính hợp lệ của dữ liệu.
- Ghi nhật ký truy cập bằng Middleware Logger.
- Xử lý lỗi bằng Error Handling Middleware.

### 7.2. Chức năng mở rộng

- Hiển thị ảnh bìa sách.
- Thống kê tổng số đầu sách, thể loại và số lượng sách.
- Tìm kiếm tiếng Việt có dấu và không dấu.
- Lọc sách theo thể loại.
- Sắp xếp sách theo tên, năm xuất bản và số lượng.
- Sắp xếp mặc định theo mã sách tăng dần.
- Chuyển đổi giao diện sáng và tối.
- Chuyển đổi chế độ hiển thị lưới và danh sách.
- Hiển thị 5 quyển sách mỗi hàng trên màn hình lớn.
- Đánh dấu sách yêu thích.
- Lưu tùy chọn giao diện và sách yêu thích bằng LocalStorage.
- Hộp thoại xác nhận trước khi xóa sách.
- Thông báo khi thêm, sửa hoặc xóa sách thành công.
- Responsive trên nhiều kích thước màn hình.
- Hiển thị bìa mặc định khi không có ảnh bìa sách.

---

## 8. Quá trình xây dựng và chạy ứng dụng

### 8.1. Khởi tạo dự án

Tạo thư mục dự án:

```bash
mkdir Bt05
cd Bt05
```

Khởi tạo Node.js:

```bash
npm init -y
```

Cài đặt Express và EJS:

```bash
npm install express ejs
```

Cài đặt Nodemon:

```bash
npm install --save-dev nodemon
```

Cấu hình các lệnh chạy ứng dụng:

```bash
npm pkg set scripts.start="node app.js"
npm pkg set scripts.dev="nodemon app.js"
```

Tạo file `.gitignore`:

```text
node_modules/
.env
*.log
```

**Hình 1. Khởi tạo dự án và cài đặt các thư viện**

![Khởi tạo dự án](images/01-khoi-tao-du-an.png)

### 8.2. Xây dựng cấu trúc MVC và chạy server

Tạo các thư mục Model, View, Controller, Routes, Middleware và các thành phần cần thiết.

Chạy ứng dụng trong môi trường phát triển:

```bash
npm run dev
```

Hoặc chạy bằng lệnh:

```bash
npm start
```

Truy cập website tại:

http://localhost:3000/

**Hình 2. Cấu trúc dự án và khởi động server**

![Chạy server](images/02-chay-server.png)

---

## 9. Kết quả xây dựng và kiểm thử chức năng

### 9.1. Hiển thị danh sách sách

Trang chủ hiển thị danh sách 10 quyển sách ban đầu, bao gồm ảnh bìa, mã sách, tên sách, tác giả, thể loại, năm xuất bản và số lượng.

Người dùng có thể lựa chọn các chức năng xem chi tiết, chỉnh sửa hoặc xóa sách.

**Hình 3. Giao diện danh sách sách**

![Danh sách sách](images/03-danh-sach-sach.png)

### 9.2. Xem chi tiết sách

Người dùng lựa chọn một quyển sách để xem đầy đủ thông tin.

Ví dụ:

http://localhost:3000/books/S001

**Hình 4. Giao diện chi tiết sách**

![Chi tiết sách](images/04-chi-tiet-sach.png)

### 9.3. Thêm sách mới

Truy cập:

http://localhost:3000/books/add

Nhập dữ liệu sách thử nghiệm:

| Thuộc tính | Giá trị |
|---|---|
| Mã sách | S011 |
| Tên sách | Hoàng tử bé |
| Tác giả | Antoine de Saint-Exupéry |
| Thể loại | Văn học |
| Năm xuất bản | 1943 |
| Số lượng | 5 |

Sau khi thêm thành công, dữ liệu được lưu vào file JSON và hiển thị trong danh sách sách.

**Hình 5. Kết quả thêm sách thành công**

![Thêm sách](images/05-them-sach.png)

### 9.4. Chỉnh sửa thông tin sách

Truy cập:

http://localhost:3000/books/edit/S011

Thay đổi số lượng sách Hoàng tử bé từ 5 thành 10.

Sau khi lưu, thông tin sách được cập nhật trong hệ thống.

**Hình 6. Kết quả chỉnh sửa sách**

![Chỉnh sửa sách](images/06-chinh-sua-sach.png)

### 9.5. Xóa sách

Lựa chọn sách cần xóa và xác nhận trong hộp thoại.

Sau khi xóa thành công, sách không còn xuất hiện trong danh sách và dữ liệu được cập nhật trong file JSON.

Sách thử nghiệm S011 được xóa sau khi hoàn thành kiểm thử để giữ lại 10 quyển sách ban đầu.

**Hình 7. Kết quả xóa sách**

![Xóa sách](images/07-xoa-sach.png)

### 9.6. Tìm kiếm sách

Người dùng nhập từ khóa vào ô tìm kiếm.

Hệ thống hỗ trợ tìm kiếm theo:

- Mã sách.
- Tên sách.
- Tác giả.
- Thể loại.

Ngoài ra, ứng dụng hỗ trợ tìm kiếm tiếng Việt không dấu nhằm nâng cao trải nghiệm người dùng.

Ví dụ: nhập từ khóa `mat biec` để tìm sách Mắt biếc.

**Hình 8. Kết quả tìm kiếm sách**

![Tìm kiếm sách](images/08-tim-kiem-sach.png)

---

## 10. Kiểm tra dữ liệu đầu vào (Validation)

Ứng dụng thực hiện kiểm tra dữ liệu phía server trước khi thêm hoặc cập nhật thông tin sách.

Các điều kiện kiểm tra:

- Không được bỏ trống thông tin bắt buộc.
- Mã sách không được trùng lặp.
- Mã sách chỉ chứa chữ cái, chữ số và dấu gạch ngang.
- Năm xuất bản phải là số nguyên hợp lệ.
- Năm xuất bản phải lớn hơn 0 và không vượt quá năm hiện tại.
- Số lượng sách phải là số nguyên không âm.

Khi dữ liệu không hợp lệ, hệ thống hiển thị thông báo lỗi và không thực hiện lưu dữ liệu.

Kiểm thử bằng cách thêm sách có mã `S001` đã tồn tại trong thư viện.

**Hình 9. Kiểm tra dữ liệu đầu vào**

![Validation](images/09-validation.png)

---

## 11. Xây dựng Middleware

### 11.1. Error Handling Middleware

File `middleware/errorHandler.js` được sử dụng để xử lý lỗi tập trung.

Khi người dùng truy cập đường dẫn hoặc mã sách không tồn tại, ứng dụng trả về mã trạng thái HTTP phù hợp và hiển thị trang thông báo lỗi.

Kiểm thử bằng đường dẫn:

http://localhost:3000/books/S999

Kết quả: hệ thống hiển thị trang lỗi 404 do không tìm thấy sách.

**Hình 10. Giao diện xử lý lỗi 404**

![Trang lỗi 404](images/10-trang-loi-404.png)

### 11.2. Logger Middleware

File `middleware/logger.js` được sử dụng để ghi nhận các yêu cầu HTTP gửi đến server.

Thông tin ghi nhận bao gồm:

- Ngày và giờ truy cập.
- Phương thức HTTP.
- Đường dẫn yêu cầu.
- Mã trạng thái HTTP.
- Thời gian xử lý yêu cầu.

Middleware giúp theo dõi hoạt động của website, hỗ trợ kiểm thử và phát hiện lỗi trong quá trình phát triển.

**Hình 11. Kết quả hoạt động của Middleware Logger**

![Middleware Logger](images/11-logger.png)

---

## 12. Triển khai website lên Render

Sau khi hoàn thành xây dựng và kiểm thử trên localhost, mã nguồn được đưa lên GitHub và triển khai website bằng dịch vụ Render.

### 12.1. Đưa mã nguồn lên GitHub

Repository:

https://github.com/lengockhoi-0601/NodeJS

Thư mục bài tập:

```text
NodeJS/Bai04/Bt05
```

Nội dung commit:

```text
Add Bt05 - Library Management Website
```

### 12.2. Cấu hình Web Service trên Render

Truy cập:

https://dashboard.render.com/

Tạo Web Service và kết nối với repository NodeJS trên GitHub.

Thông tin cấu hình:

| Thuộc tính | Giá trị |
|---|---|
| Name | khoi-library |
| Language | Node |
| Branch | main |
| Root Directory | Bai04/Bt05 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |

**Hình 12. Cấu hình triển khai website trên Render**

![Cấu hình Render](images/12-cau-hinh-render.png)

### 12.3. Deploy website

Sau khi hoàn thành cấu hình, lựa chọn Deploy Web Service.

Render tiến hành tải mã nguồn, cài đặt thư viện và khởi động ứng dụng.

**Hình 13. Kết quả triển khai thành công trên Render**

![Deploy thành công](images/13-deploy-thanh-cong.png)

### 12.4. Kết quả website trực tuyến

Website được triển khai tại địa chỉ:

**https://khoi-library.onrender.com/**

Người dùng có thể truy cập website thông qua Internet mà không cần cài đặt môi trường Node.js trên máy tính cá nhân.

**Hình 14. Giao diện website sau khi triển khai**

![Website trực tuyến](images/14-website-online.png)

---

## 13. Chia sẻ ứng dụng cho bạn học kiểm thử, ghi nhận phản hồi và cải tiến sản phẩm

Đường dẫn ứng dụng dùng để chia sẻ và kiểm thử:

https://khoi-library.onrender.com/

### 13.1. Nội dung phản hồi

Các nội dung góp ý dự kiến dành cho ba bạn học kiểm thử và xác nhận:

| STT | Bạn học | Nội dung phản hồi dự kiến |
|---|---|---|
| 1 | Kiệt | Giao diện đẹp nhưng cần bổ sung ảnh bìa để dễ nhận diện từng quyển sách. |
| 2 | Tiến | Bố cục danh sách sách chưa tận dụng tốt chiều rộng màn hình, nên hiển thị nhiều sách hơn trên mỗi hàng. |
| 3 | Danh | Sách được thêm lại xuất hiện ở cuối danh sách, nên sắp xếp theo thứ tự mã sách để thuận tiện quản lý. |

### 13.2. Nội dung cải tiến sản phẩm

| STT | Nội dung cải tiến | Kết quả |
|---|---|---|
| 1 | Bổ sung ảnh bìa thật cho từng quyển sách tại trang danh sách và trang chi tiết. | Giao diện trực quan, sinh động và dễ nhận diện sách hơn. |
| 2 | Điều chỉnh bố cục hiển thị 5 quyển sách trên mỗi hàng đối với màn hình lớn. | Tận dụng tốt không gian hiển thị, bố cục cân đối hơn. |
| 3 | Sắp xếp danh sách sách theo mã sách tăng dần. | Danh sách được trình bày đúng thứ tự, thuận tiện theo dõi và quản lý. |

### 13.3. Kết quả cải tiến

Sau quá trình cải tiến, website đạt được những kết quả sau:

- Giao diện hiện đại và trực quan hơn.
- Bố cục danh sách sách khoa học, cân đối.
- Thông tin sách được trình bày rõ ràng.
- Thuận tiện trong quá trình tìm kiếm và quản lý sách.
- Nâng cao trải nghiệm người dùng.

Các nội dung cải tiến đã được thực hiện trong quá trình phát triển ứng dụng. Phản hồi của từng bạn học cần được xác nhận sau khi kiểm thử thực tế.

---

## 14. Hướng dẫn cài đặt và sử dụng

### Bước 1. Clone repository

```bash
git clone https://github.com/lengockhoi-0601/NodeJS.git
```

### Bước 2. Di chuyển đến thư mục dự án

```bash
cd NodeJS/Bai04/Bt05
```

### Bước 3. Cài đặt thư viện

```bash
npm install
```

### Bước 4. Khởi động ứng dụng

```bash
npm start
```

Hoặc sử dụng chế độ phát triển:

```bash
npm run dev
```

### Bước 5. Truy cập website

http://localhost:3000/

Hoặc sử dụng website đã triển khai:

https://khoi-library.onrender.com/

---

## 15. Hạn chế và hướng phát triển

### Hạn chế

- Dữ liệu hiện tại được lưu trữ bằng file JSON.
- Chưa tích hợp cơ sở dữ liệu chuyên dụng.
- Chưa có chức năng đăng nhập và phân quyền người dùng.
- Dữ liệu thay đổi trên Render Free có thể không được lưu giữ sau khi dịch vụ khởi động lại hoặc triển khai lại.
- Website có thể cần thời gian khởi động khi dịch vụ miễn phí không hoạt động trong một khoảng thời gian.

### Hướng phát triển

- Tích hợp MongoDB hoặc MySQL.
- Xây dựng chức năng đăng nhập và phân quyền.
- Bổ sung chức năng quản lý mượn và trả sách.
- Quản lý độc giả và lịch sử mượn sách.
- Hỗ trợ tải ảnh bìa sách trực tiếp.
- Bổ sung báo cáo và thống kê thư viện.

---

## 16. Kết luận

Qua quá trình thực hiện Bài 05, sinh viên đã xây dựng website quản lý thư viện bằng Node.js, Express và EJS theo mô hình MVC.

Ứng dụng đáp ứng các chức năng quản lý sách cơ bản, bao gồm hiển thị danh sách, xem chi tiết, thêm, sửa, xóa, tìm kiếm, kiểm tra dữ liệu đầu vào và xử lý lỗi bằng Middleware.

Bên cạnh các chức năng chính, website còn được mở rộng với giao diện sáng tối, ảnh bìa sách, bộ lọc, sắp xếp, danh sách yêu thích và thiết kế Responsive nhằm nâng cao trải nghiệm người dùng.

Ứng dụng đã được đưa lên GitHub và triển khai trực tuyến thông qua Render.

Thông qua bài tập, sinh viên củng cố kiến thức về Node.js, Express, mô hình MVC, Template Engine, Middleware, Validation, quản lý mã nguồn và triển khai ứng dụng web.

---

## 17. Thông tin tác giả

- **Họ và tên:** Lê Ngọc Khôi
- **MSSV:** CDCNTT18B16
- **GitHub:** https://github.com/lengockhoi-0601
- **Website:** https://khoi-library.onrender.com/

---

**KHOI OCEAN LIBRARY**

*Developed by Lê Ngọc Khôi — CDCNTT18B16*

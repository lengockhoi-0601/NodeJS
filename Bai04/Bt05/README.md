
<div align="center">

# Bài 05. Xây dựng website quản lý thư viện

<img src="public/assets/logo.svg" width="120" alt="Khoi Ocean Library Logo">

# 🌊 KHOI OCEAN LIBRARY

*Không gian tri thức giữa lòng đại dương*

![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

[![Website](https://img.shields.io/badge/WEBSITE-KHOI_LIBRARY-0077B6?style=for-the-badge&logo=render&logoColor=white)](https://khoi-library.onrender.com/)
[![GitHub](https://img.shields.io/badge/SOURCE_CODE-GITHUB-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/lengockhoi-0601/NodeJS/tree/main/Bai04/Bt05)

**Lê Ngọc Khôi | CDCNTT18B16**

---

<img src="images/14-website-online.png" width="100%" alt="Khoi Ocean Library">

*Website quản lý thư viện — Phong cách đại dương*

</div>

---

## 📑 Mục lục

- [01. Thông tin sinh viên](#01-thông-tin-sinh-viên)
- [02. Giới thiệu đề tài](#02-giới-thiệu-đề-tài)
- [03. Công nghệ sử dụng](#03-công-nghệ-sử-dụng)
- [04. Cấu trúc dự án](#04-cấu-trúc-dự-án)
- [05. Kiến trúc MVC](#05-kiến-trúc-mvc)
- [06. Dữ liệu sách](#06-dữ-liệu-sách)
- [07. Chức năng ứng dụng](#07-chức-năng-ứng-dụng)
- [08. Quá trình xây dựng](#08-quá-trình-xây-dựng)
- [09. Kết quả kiểm thử](#09-kết-quả-kiểm-thử)
- [10. Validation và Middleware](#10-validation-và-middleware)
- [11. Triển khai website](#11-triển-khai-website)
- [12. Phản hồi và cải tiến sản phẩm](#12-phản-hồi-và-cải-tiến-sản-phẩm)
- [13. Hướng dẫn cài đặt](#13-hướng-dẫn-cài-đặt)
- [14. Hạn chế và hướng phát triển](#14-hạn-chế-và-hướng-phát-triển)
- [15. Kết luận](#15-kết-luận)

---

## 01. Thông tin sinh viên

| Thông tin | Nội dung |
| :--- | :--- |
| 👤 Họ và tên | **Lê Ngọc Khôi** |
| 🎓 Mã số sinh viên | **CDCNTT18B16** |
| 📚 Môn học | NodeJS |
| 📝 Bài tập | Bài 05. Xây dựng website quản lý thư viện |
| 🌊 Tên ứng dụng | KHOI OCEAN LIBRARY |
| 💻 Mã nguồn | [GitHub Repository](https://github.com/lengockhoi-0601/NodeJS/tree/main/Bai04/Bt05) |
| 🌐 Website | [khoi-library.onrender.com](https://khoi-library.onrender.com/) |

---

## 02. Giới thiệu đề tài

> **KHOI OCEAN LIBRARY — Không gian tri thức giữa lòng đại dương.**

KHOI OCEAN LIBRARY là website quản lý thư viện được xây dựng bằng Node.js, Express.js và EJS theo mô hình MVC (Model - View - Controller).

Ứng dụng hỗ trợ quản lý thông tin sách thông qua các chức năng hiển thị danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm sách.

Giao diện được lấy cảm hứng từ vẻ đẹp biển Nha Trang, kết hợp phong cách thiết kế hiện đại, hình ảnh bìa sách, màu sắc đại dương và chế độ giao diện sáng tối nhằm mang đến trải nghiệm trực quan cho người dùng.

### Mục tiêu đề tài

- Áp dụng kiến thức Node.js và Express.js vào thực tế.
- Xây dựng ứng dụng theo mô hình MVC.
- Thực hiện đầy đủ các chức năng CRUD.
- Sử dụng Template Engine để hiển thị dữ liệu động.
- Kiểm tra tính hợp lệ của dữ liệu đầu vào.
- Xây dựng Middleware ghi log và xử lý lỗi.
- Triển khai ứng dụng trên nền tảng hosting miễn phí.
- Cải thiện sản phẩm và trải nghiệm người dùng.

### Tổng quan thư viện

<div align="center">

| 📚 Đầu sách | 🗂️ Thể loại | 📖 Số lượng sách |
| :---: | :---: | :---: |
| **10** | **5** | **50** |

*Thống kê dữ liệu ban đầu của thư viện.*

</div>

---

## 03. Công nghệ sử dụng

### Backend

| Công nghệ | Vai trò |
| :--- | :--- |
| ![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white) | Môi trường thực thi JavaScript phía server |
| ![Express](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white) | Xây dựng server, Routes và Middleware |
| ![JSON](https://img.shields.io/badge/JSON-292929?logo=json&logoColor=white) | Lưu trữ dữ liệu sách |
| ![Nodemon](https://img.shields.io/badge/Nodemon-76D04B?logo=nodemon&logoColor=white) | Tự động khởi động lại server |

### Frontend

| Công nghệ | Vai trò |
| :--- | :--- |
| ![EJS](https://img.shields.io/badge/EJS-B4CA65?logo=ejs&logoColor=black) | Template Engine |
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) | Xây dựng cấu trúc giao diện |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) | Thiết kế giao diện và Responsive |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) | Xử lý tương tác người dùng |
| Font Awesome | Hệ thống biểu tượng |
| Google Fonts | Kiểu chữ Be Vietnam Pro và Playfair Display |
| LocalStorage | Lưu tùy chọn giao diện và sách yêu thích |

### Công cụ phát triển và triển khai

| Công cụ | Vai trò |
| :--- | :--- |
| Visual Studio Code | Soạn thảo mã nguồn |
| GitHub | Quản lý và lưu trữ mã nguồn |
| Render | Triển khai website trực tuyến |

---

## 04. Cấu trúc dự án

```text
📁 Bt05
│
├── 📁 controllers
│   └── bookController.js
│
├── 📁 data
│   └── books.json
│
├── 📁 images
│   └── 14 ảnh minh chứng
│
├── 📁 middleware
│   ├── logger.js
│   └── errorHandler.js
│
├── 📁 models
│   └── bookModel.js
│
├── 📁 public
│   ├── 📁 assets
│   │   ├── 📁 books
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
│
├── 📁 routes
│   └── bookRoutes.js
│
├── 📁 views
│   ├── 📁 partials
│   │   ├── header.ejs
│   │   ├── sidebar.ejs
│   │   └── footer.ejs
│   ├── index.ejs
│   ├── detail.ejs
│   ├── add.ejs
│   ├── edit.ejs
│   └── error.ejs
│
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

### Vai trò các thành phần

| Thành phần | Chức năng |
| :--- | :--- |
| `models/` | Quản lý và thao tác dữ liệu |
| `views/` | Xây dựng giao diện người dùng |
| `controllers/` | Xử lý nghiệp vụ |
| `routes/` | Định tuyến yêu cầu HTTP |
| `middleware/` | Ghi log và xử lý lỗi |
| `data/` | Lưu trữ dữ liệu JSON |
| `public/` | Chứa CSS, JavaScript và hình ảnh |
| `images/` | Lưu ảnh minh chứng bài tập |
| `app.js` | Khởi tạo và cấu hình ứng dụng |

---

## 05. Kiến trúc MVC

Ứng dụng áp dụng mô hình MVC nhằm phân chia rõ ràng trách nhiệm giữa các thành phần, giúp mã nguồn dễ quản lý, bảo trì và mở rộng.

### Sơ đồ hoạt động

```mermaid
flowchart TD
    A[Người dùng / Browser] --> B[Express Server]
    B --> C[Logger Middleware]
    C --> D[Routes]
    D --> E[Controller]
    E --> F[Model]
    F <--> G[(books.json)]
    F --> E
    E --> H[View - EJS]
    H --> A
    E --> I[Error Handling Middleware]
    I --> J[Error View]
    J --> A

    style B fill:#0077B6,color:#fff
    style D fill:#0096C7,color:#fff
    style E fill:#023E8A,color:#fff
    style F fill:#0077B6,color:#fff
    style G fill:#CAF0F8,color:#023E8A
    style H fill:#0096C7,color:#fff
```

### Model

**File:** `models/bookModel.js`

- Đọc và ghi dữ liệu JSON.
- Lấy danh sách sách.
- Tìm sách theo mã.
- Thêm, sửa và xóa sách.
- Tìm kiếm sách theo từ khóa.

### View

**Thư mục:** `views/`

- Hiển thị dữ liệu động bằng EJS.
- Xây dựng trang danh sách và chi tiết sách.
- Xây dựng biểu mẫu thêm và chỉnh sửa.
- Hiển thị thông báo và trang lỗi.

### Controller

**File:** `controllers/bookController.js`

- Tiếp nhận và xử lý yêu cầu.
- Kiểm tra dữ liệu đầu vào.
- Gọi Model để thao tác dữ liệu.
- Sắp xếp sách theo mã tăng dần.
- Truyền dữ liệu đến View.

### Routes

**File:** `routes/bookRoutes.js`

| Method | Endpoint | Chức năng |
| :---: | :--- | :--- |
| `GET` | `/` | Chuyển hướng đến danh sách sách |
| `GET` | `/books` | Hiển thị danh sách |
| `GET` | `/books?keyword=...` | Tìm kiếm sách |
| `GET` | `/books/:id` | Xem chi tiết |
| `GET` | `/books/add` | Biểu mẫu thêm sách |
| `POST` | `/books/add` | Thêm sách mới |
| `GET` | `/books/edit/:id` | Biểu mẫu chỉnh sửa |
| `POST` | `/books/edit/:id` | Cập nhật sách |
| `POST` | `/books/delete/:id` | Xóa sách |

---

## 06. Dữ liệu sách

Dữ liệu được lưu trữ tại file `data/books.json`.

### Cấu trúc dữ liệu

| Thuộc tính | Kiểu dữ liệu | Ý nghĩa |
| :--- | :---: | :--- |
| `id` | String | Mã sách |
| `title` | String | Tên sách |
| `author` | String | Tác giả |
| `category` | String | Thể loại |
| `year` | Number | Năm xuất bản |
| `quantity` | Number | Số lượng |

### Dữ liệu mẫu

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

### Danh sách 10 quyển sách ban đầu

| Mã sách | Tên sách | Tác giả | Thể loại | Năm | SL |
| :---: | :--- | :--- | :--- | :---: | :---: |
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

<details>
<summary><b>📚 Bộ sưu tập ảnh bìa sách</b></summary>

<br>

<div align="center">

| S001 | S002 | S003 | S004 | S005 |
| :---: | :---: | :---: | :---: | :---: |
| <img src="public/assets/books/S001.jpg" width="100"> | <img src="public/assets/books/S002.jpg" width="100"> | <img src="public/assets/books/S003.jpg" width="100"> | <img src="public/assets/books/S004.jpg" width="100"> | <img src="public/assets/books/S005.jpg" width="100"> |
| Ông già và biển cả | Hai vạn dặm dưới biển | Đảo giấu vàng | Mắt biếc | Cho tôi xin một vé đi tuổi thơ |

| S006 | S007 | S008 | S009 | S010 |
| :---: | :---: | :---: | :---: | :---: |
| <img src="public/assets/books/S006.jpg" width="100"> | <img src="public/assets/books/S007.jpg" width="100"> | <img src="public/assets/books/S008.jpg" width="100"> | <img src="public/assets/books/S009.jpg" width="100"> | <img src="public/assets/books/S010.jpg" width="100"> |
| Nhà giả kim | Đắc nhân tâm | Atomic Habits | Clean Code | Eloquent JavaScript |

</div>

</details>

---

## 07. Chức năng ứng dụng

### Chức năng chính

| STT | Chức năng | Trạng thái |
| :---: | :--- | :---: |
| 01 | Hiển thị danh sách sách | ✅ |
| 02 | Xem chi tiết sách | ✅ |
| 03 | Thêm sách mới | ✅ |
| 04 | Chỉnh sửa thông tin sách | ✅ |
| 05 | Xóa sách | ✅ |
| 06 | Tìm kiếm sách | ✅ |
| 07 | Kiểm tra dữ liệu đầu vào | ✅ |
| 08 | Middleware Logger | ✅ |
| 09 | Error Handling Middleware | ✅ |
| 10 | Triển khai website trực tuyến | ✅ |

### Chức năng mở rộng

| Tính năng | Mô tả |
| :--- | :--- |
| 🌊 Ocean Design | Giao diện lấy cảm hứng từ biển Nha Trang |
| 📚 Book Cover | Hiển thị ảnh bìa sách thật |
| ☀️ Light Mode | Giao diện đại dương ban ngày |
| 🌙 Dark Mode | Giao diện đại dương ban đêm |
| 📊 Dashboard | Thống kê dữ liệu thư viện |
| 🔍 Smart Search | Tìm kiếm tiếng Việt có dấu và không dấu |
| 🗂️ Category Filter | Lọc sách theo thể loại |
| 🔃 Sorting | Sắp xếp theo tên, năm và số lượng |
| ❤️ Favorites | Đánh dấu sách yêu thích |
| 🔲 Grid View | Hiển thị sách dạng lưới |
| 📋 List View | Hiển thị sách dạng danh sách |
| 📱 Responsive | Tương thích nhiều kích thước màn hình |
| 💬 Notification | Thông báo kết quả thao tác |
| 🛡️ Confirmation | Xác nhận trước khi xóa sách |
| 💾 LocalStorage | Lưu tùy chọn giao diện và yêu thích |

---

## 08. Quá trình xây dựng

### 8.1. Khởi tạo dự án Node.js

Tạo thư mục dự án:

```bash
mkdir Bt05
cd Bt05
```

Khởi tạo dự án:

```bash
npm init -y
```

Cài đặt các thư viện:

```bash
npm install express ejs
npm install --save-dev nodemon
```

Cấu hình scripts:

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

<div align="center">

<img src="images/01-khoi-tao-du-an.png" width="95%">

*Hình 01. Khởi tạo dự án và cài đặt thư viện.*

</div>

### 8.2. Xây dựng cấu trúc MVC và khởi động server

Tạo các thư mục Model, View, Controller, Routes, Middleware và cấu hình Express Server.

Chạy ứng dụng:

```bash
npm run dev
```

Hoặc:

```bash
npm start
```

Truy cập địa chỉ:

```text
http://localhost:3000/
```

<div align="center">

<img src="images/02-chay-server.png" width="95%">

*Hình 02. Cấu trúc MVC và khởi động server.*

</div>

---

## 09. Kết quả kiểm thử

### 9.1. Hiển thị danh sách sách

Trang chủ hiển thị danh sách 10 quyển sách, ảnh bìa, mã sách, tên sách, tác giả, thể loại, năm xuất bản và số lượng.

Danh sách được sắp xếp theo mã sách tăng dần và hiển thị 5 quyển sách trên mỗi hàng đối với màn hình lớn.

<div align="center">

<img src="images/03-danh-sach-sach.png" width="100%">

*Hình 03. Giao diện danh sách sách.*

</div>

### 9.2. Xem chi tiết sách

Người dùng có thể lựa chọn một quyển sách để xem đầy đủ thông tin và ảnh bìa.

**Đường dẫn kiểm thử:**

```text
http://localhost:3000/books/S001
```

<div align="center">

<img src="images/04-chi-tiet-sach.png" width="100%">

*Hình 04. Giao diện chi tiết sách.*

</div>

### 9.3. Thêm sách mới — Create

Truy cập trang thêm sách và nhập thông tin sách thử nghiệm.

| Thuộc tính | Giá trị |
| :--- | :--- |
| Mã sách | S011 |
| Tên sách | Hoàng tử bé |
| Tác giả | Antoine de Saint-Exupéry |
| Thể loại | Văn học |
| Năm xuất bản | 1943 |
| Số lượng | 5 |

**Kết quả:** Sách mới được thêm vào danh sách và lưu trong file JSON.

<div align="center">

<img src="images/05-them-sach.png" width="100%">

*Hình 05. Kết quả thêm sách thành công.*

</div>

### 9.4. Chỉnh sửa sách — Update

Thực hiện chỉnh sửa sách thử nghiệm S011.

| Nội dung | Trước khi sửa | Sau khi sửa |
| :--- | :---: | :---: |
| Số lượng | 5 | 10 |

**Kết quả:** Thông tin sách được cập nhật thành công.

<div align="center">

<img src="images/06-chinh-sua-sach.png" width="100%">

*Hình 06. Kết quả chỉnh sửa sách thành công.*

</div>

### 9.5. Xóa sách — Delete

Lựa chọn sách S011 và xác nhận xóa thông qua hộp thoại xác nhận.

**Kết quả:** Sách thử nghiệm được xóa khỏi danh sách, giữ lại 10 quyển sách ban đầu.

<div align="center">

<img src="images/07-xoa-sach.png" width="100%">

*Hình 07. Kết quả xóa sách thành công.*

</div>

### 9.6. Tìm kiếm sách — Search

Ứng dụng hỗ trợ tìm kiếm theo mã sách, tên sách, tác giả và thể loại.

Ngoài ra, hệ thống hỗ trợ tìm kiếm tiếng Việt không dấu.

Ví dụ:

```text
mat biec
```

**Kết quả:** Hiển thị quyển sách Mắt biếc phù hợp với từ khóa tìm kiếm.

<div align="center">

<img src="images/08-tim-kiem-sach.png" width="100%">

*Hình 08. Kết quả tìm kiếm sách.*

</div>

---

## 10. Validation và Middleware

### 10.1. Kiểm tra dữ liệu đầu vào

Ứng dụng thực hiện Validation phía server trước khi thêm hoặc cập nhật sách.

| Điều kiện kiểm tra | Yêu cầu |
| :--- | :--- |
| Thông tin bắt buộc | Không được bỏ trống |
| Mã sách | Không được trùng lặp |
| Định dạng mã sách | Chữ cái, chữ số và dấu gạch ngang |
| Năm xuất bản | Số nguyên dương, không vượt quá năm hiện tại |
| Số lượng | Số nguyên không âm |

**Trường hợp kiểm thử:** Thêm sách có mã S001 đã tồn tại.

**Kết quả:** Hệ thống từ chối lưu dữ liệu và hiển thị thông báo lỗi.

<div align="center">

<img src="images/09-validation.png" width="100%">

*Hình 09. Kiểm tra dữ liệu đầu vào.*

</div>

### 10.2. Error Handling Middleware

**File:** `middleware/errorHandler.js`

Middleware xử lý lỗi tập trung và hiển thị trang lỗi tương ứng với mã trạng thái HTTP.

Đường dẫn kiểm thử:

```text
http://localhost:3000/books/S999
```

**Kết quả:** Hệ thống trả về lỗi 404 vì không tìm thấy sách.

<div align="center">

<img src="images/10-trang-loi-404.png" width="100%">

*Hình 10. Giao diện xử lý lỗi 404.*

</div>

### 10.3. Logger Middleware

**File:** `middleware/logger.js`

Middleware ghi nhận thông tin của các yêu cầu HTTP gửi đến server, bao gồm:

- Ngày và giờ truy cập.
- Phương thức HTTP.
- Đường dẫn yêu cầu.
- Mã trạng thái HTTP.
- Thời gian xử lý yêu cầu.

<div align="center">

<img src="images/11-logger.png" width="100%">

*Hình 11. Kết quả hoạt động của Middleware Logger.*

</div>

### Tổng hợp kết quả kiểm thử

| STT | Trường hợp kiểm thử | Kết quả mong đợi | Trạng thái |
| :---: | :--- | :--- | :---: |
| 01 | Hiển thị danh sách | Hiển thị 10 quyển sách ban đầu | PASS |
| 02 | Xem chi tiết S001 | Hiển thị đúng thông tin | PASS |
| 03 | Thêm sách S011 | Thêm sách thành công | PASS |
| 04 | Chỉnh sửa S011 | Cập nhật số lượng | PASS |
| 05 | Xóa sách S011 | Xóa khỏi danh sách | PASS |
| 06 | Tìm kiếm sách | Hiển thị kết quả phù hợp | PASS |
| 07 | Thêm mã sách trùng | Hiển thị lỗi Validation | PASS |
| 08 | Truy cập sách S999 | Hiển thị trang lỗi 404 | PASS |
| 09 | Gửi yêu cầu HTTP | Ghi log trên Terminal | PASS |

---

## 11. Triển khai website

### 11.1. Đưa mã nguồn lên GitHub

Mã nguồn được lưu trữ tại:

**Repository:** [lengockhoi-0601/NodeJS](https://github.com/lengockhoi-0601/NodeJS)

**Thư mục bài tập:**

```text
NodeJS/Bai04/Bt05
```

**Nội dung commit:**

```text
Add Bt05 - Library Management Website
```

### 11.2. Cấu hình Render Web Service

Truy cập [Render Dashboard](https://dashboard.render.com/) và tạo Web Service kết nối với repository NodeJS.

| Thuộc tính | Cấu hình |
| :--- | :--- |
| Name | `khoi-library` |
| Language | Node |
| Branch | `main` |
| Root Directory | `Bai04/Bt05` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free |

<div align="center">

<img src="images/12-cau-hinh-render.png" width="100%">

*Hình 12. Cấu hình Web Service trên Render.*

</div>

### 11.3. Triển khai ứng dụng

Sau khi hoàn thành cấu hình, tiến hành Deploy Web Service.

Render tự động tải mã nguồn từ GitHub, cài đặt thư viện và khởi động ứng dụng.

<div align="center">

<img src="images/13-deploy-thanh-cong.png" width="100%">

*Hình 13. Kết quả triển khai thành công.*

</div>

### 11.4. Website trực tuyến

<div align="center">

[![Live Website](https://img.shields.io/badge/TRUY_CẬP_WEBSITE-KHOI_OCEAN_LIBRARY-0077B6?style=for-the-badge&logo=render&logoColor=white)](https://khoi-library.onrender.com/)

**https://khoi-library.onrender.com/**

<img src="images/14-website-online.png" width="100%">

*Hình 14. Giao diện website sau khi triển khai trực tuyến.*

</div>

> [!NOTE]
> Website sử dụng Render Free nên có thể cần thời gian khởi động ở lần truy cập đầu tiên sau một khoảng thời gian không hoạt động.

---

## 12. Phản hồi và cải tiến sản phẩm

### Chia sẻ ứng dụng cho bạn học kiểm thử

Đường dẫn ứng dụng:

**https://khoi-library.onrender.com/**

Đối tượng kiểm thử dự kiến gồm 3 bạn học: Kiệt, Tiến và Danh.

Nội dung kiểm thử tập trung vào giao diện, bố cục hiển thị và trải nghiệm quản lý sách.

### 12.1. Nội dung phản hồi dự kiến

| STT | Bạn học | Nội dung góp ý dự kiến |
| :---: | :---: | :--- |
| 01 | **Kiệt** | Giao diện đẹp nhưng nên bổ sung ảnh bìa sách để dễ nhận diện từng quyển sách. |
| 02 | **Tiến** | Bố cục danh sách sách chưa tận dụng tốt chiều rộng màn hình. Nên hiển thị nhiều sách hơn trên mỗi hàng. |
| 03 | **Danh** | Sách được thêm lại xuất hiện ở cuối danh sách. Nên sắp xếp sách theo thứ tự mã để thuận tiện quản lý. |

### 12.2. Nội dung cải tiến

| Hạng mục | Trước cải tiến | Sau cải tiến |
| :--- | :--- | :--- |
| Ảnh bìa sách | Sử dụng bìa thiết kế mặc định | Bổ sung ảnh bìa thật tại trang danh sách và chi tiết |
| Bố cục hiển thị | 4 quyển sách mỗi hàng trên màn hình lớn | 5 quyển sách mỗi hàng trên màn hình lớn |
| Thứ tự sách | Theo thứ tự lưu trữ trong JSON | Sắp xếp theo mã sách tăng dần |

### 12.3. Kết quả cải tiến

- Giao diện trực quan và sinh động hơn.
- Bố cục hiển thị cân đối, khoa học.
- Dễ dàng nhận diện và quản lý từng quyển sách.
- Danh sách được sắp xếp theo thứ tự hợp lý.
- Nâng cao trải nghiệm người dùng.

Các cải tiến trên đã được thực hiện trong quá trình phát triển. Nội dung phản hồi dự kiến cần được các bạn học xác nhận sau khi kiểm thử thực tế.

---

## 13. Hướng dẫn cài đặt

### Yêu cầu môi trường

- Node.js
- npm
- Git
- Trình duyệt web

### Bước 1 — Clone repository

```bash
git clone https://github.com/lengockhoi-0601/NodeJS.git
```

### Bước 2 — Di chuyển đến thư mục bài tập

```bash
cd NodeJS/Bai04/Bt05
```

### Bước 3 — Cài đặt thư viện

```bash
npm install
```

### Bước 4 — Khởi động ứng dụng

```bash
npm start
```

Hoặc chạy trong môi trường phát triển:

```bash
npm run dev
```

### Bước 5 — Truy cập ứng dụng

| Môi trường | Đường dẫn |
| :--- | :--- |
| Localhost | http://localhost:3000/ |
| Production | https://khoi-library.onrender.com/ |

---

## 14. Hạn chế và hướng phát triển

### Hạn chế hiện tại

- Dữ liệu được lưu trữ bằng file JSON.
- Chưa tích hợp cơ sở dữ liệu chuyên dụng.
- Chưa có hệ thống đăng nhập và phân quyền.
- Chưa hỗ trợ tải ảnh bìa trực tiếp.
- Dữ liệu thay đổi trên Render Free có thể bị mất khi dịch vụ khởi động lại hoặc redeploy.

### Hướng phát triển

- [ ] Tích hợp MongoDB hoặc MySQL.
- [ ] Xây dựng hệ thống đăng nhập và phân quyền.
- [ ] Quản lý độc giả.
- [ ] Quản lý mượn và trả sách.
- [ ] Theo dõi lịch sử mượn sách.
- [ ] Hỗ trợ tải ảnh bìa trực tiếp.
- [ ] Xây dựng báo cáo và thống kê nâng cao.

---

## 15. Kết luận

Qua quá trình thực hiện Bài 05, sinh viên đã xây dựng website quản lý thư viện bằng Node.js, Express.js và EJS theo mô hình MVC.

Ứng dụng đáp ứng các chức năng quản lý sách cơ bản, bao gồm hiển thị danh sách, xem chi tiết, thêm, sửa, xóa, tìm kiếm, Validation và Middleware.

Bên cạnh đó, ứng dụng được mở rộng với ảnh bìa sách, giao diện sáng tối, bộ lọc, sắp xếp, sách yêu thích và thiết kế Responsive.

Website đã được đưa lên GitHub và triển khai trực tuyến thông qua Render.

Thông qua bài tập, sinh viên củng cố kiến thức về xây dựng ứng dụng web, mô hình MVC, xử lý dữ liệu, thiết kế giao diện, kiểm thử và triển khai sản phẩm.

---

<div align="center">

<img src="public/assets/logo.svg" width="85">

## 🌊 KHOI OCEAN LIBRARY

*Every book is a new horizon.*

**Developed by Lê Ngọc Khôi**

**CDCNTT18B16**

[![GitHub](https://img.shields.io/badge/GitHub-lengockhoi--0601-181717?style=for-the-badge&logo=github)](https://github.com/lengockhoi-0601)

[![Website](https://img.shields.io/badge/Website-Khoi_Library-0077B6?style=for-the-badge&logo=render&logoColor=white)](https://khoi-library.onrender.com/)

---

**© 2026 Lê Ngọc Khôi — NodeJS Project**

*Thank you for visiting my project!*

</div>

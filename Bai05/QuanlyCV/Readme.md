
<div align="center">

# 🌿 KHOI TASK MANAGER

### Small steps. Great things.

*Make space for what matters.*

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-292D29?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![Render](https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render&logoColor=white)

[![Live Demo](https://img.shields.io/badge/🌐_LIVE_DEMO-48634F?style=for-the-badge)](https://khoi-task-manager.onrender.com/)
[![RESTful API](https://img.shields.io/badge/RESTful_API-81977C?style=for-the-badge)](https://khoi-task-manager.onrender.com/api/tasks)
[![GitHub](https://img.shields.io/badge/SOURCE_CODE-292D29?style=for-the-badge&logo=github)](https://github.com/lengockhoi-0601/NodeJS/tree/main/Bai05/QuanlyCV)

---

**BÀI TẬP 05 — XÂY DỰNG RESTFUL API QUẢN LÝ CÔNG VIỆC CÁ NHÂN**

**Lê Ngọc Khôi · CDCNTT18B16**

*Personal Workspace · Productivity · RESTful API*

</div>

---

## 📑 Mục lục

- [01. Giới thiệu dự án](#01-giới-thiệu-dự-án)
- [02. Thông tin sinh viên](#02-thông-tin-sinh-viên)
- [03. Giao diện ứng dụng](#03-giao-diện-ứng-dụng)
- [04. Chức năng chính](#04-chức-năng-chính)
- [05. Công nghệ sử dụng](#05-công-nghệ-sử-dụng)
- [06. Kiến trúc hệ thống](#06-kiến-trúc-hệ-thống)
- [07. Cấu trúc thư mục](#07-cấu-trúc-thư-mục)
- [08. Cơ sở dữ liệu](#08-cơ-sở-dữ-liệu)
- [09. Tài liệu RESTful API](#09-tài-liệu-restful-api)
- [10. Hướng dẫn cài đặt](#10-hướng-dẫn-cài-đặt)
- [11. Kiểm thử bằng Postman](#11-kiểm-thử-bằng-postman)
- [12. Triển khai ứng dụng](#12-triển-khai-ứng-dụng)
- [13. Kết quả thực hiện](#13-kết-quả-thực-hiện)
- [14. Định hướng phát triển](#14-định-hướng-phát-triển)
- [15. Lời kết](#15-lời-kết)

---

## 01. Giới thiệu dự án

**Khoi Task Manager** là ứng dụng quản lý công việc cá nhân được xây dựng trong khuôn khổ Bài tập 05 — Xây dựng RESTful API quản lý công việc cá nhân.

Dự án không chỉ tập trung vào việc xây dựng các API thực hiện thao tác CRUD với cơ sở dữ liệu MongoDB mà còn hướng đến việc tạo ra một không gian làm việc cá nhân hiện đại, trực quan và dễ sử dụng.

Lấy cảm hứng từ phong cách thiết kế Notion, ứng dụng sử dụng bảng màu xanh Sage kết hợp với tông màu kem nhẹ nhàng, mang lại cảm giác tập trung và thoải mái khi quản lý công việc.

Thông qua dự án này, em mong muốn vận dụng những kiến thức đã học về Node.js, Express.js, MongoDB và RESTful API vào một sản phẩm thực tế có thể sử dụng trực tiếp trên Internet.

> 🌱 Tiến bộ mỗi ngày, dù chỉ một chút.
>
> Progress, not perfection.

### 🔗 Đường dẫn dự án

| Nội dung | Đường dẫn |
|---|---|
| Website online | [Khoi Task Manager](https://khoi-task-manager.onrender.com/) |
| RESTful API | [API Tasks](https://khoi-task-manager.onrender.com/api/tasks) |
| GitHub Repository | [NodeJS - Bai05](https://github.com/lengockhoi-0601/NodeJS/tree/main/Bai05/QuanlyCV) |
| GitHub cá nhân | [lengockhoi-0601](https://github.com/lengockhoi-0601) |

---

## 02. Thông tin sinh viên

<div align="center">

<img src="https://github.com/lengockhoi-0601.png" width="110" alt="GitHub Avatar"/>

### LÊ NGỌC KHÔI

*Information Technology Student*

[![GitHub](https://img.shields.io/badge/lengockhoi--0601-181717?style=flat-square&logo=github)](https://github.com/lengockhoi-0601)

</div>

| Thông tin | Nội dung |
|---|---|
| Họ và tên | Lê Ngọc Khôi |
| Mã số sinh viên | CDCNTT18B16 |
| Bài tập | Bài 05 |
| Chủ đề | RESTful API quản lý công việc cá nhân |
| Tên sản phẩm | Khoi Task Manager |
| Phong cách thiết kế | Notion Premium |
| Năm thực hiện | 2026 |

---

## 03. Giao diện ứng dụng

### 🖥️ Personal Workspace

Giao diện được thiết kế theo phong cách tối giản, tập trung vào trải nghiệm quản lý công việc và theo dõi tiến độ cá nhân.

<div align="center">

<img src="./screenshots/12-homepage.png" width="100%" alt="Khoi Task Manager Homepage"/>

*Hình 12. Giao diện Khoi Task Manager trên localhost.*

</div>

### 🎨 Design System

| Màu sắc | Mã HEX | Vai trò |
|---|---|---|
| Cream | `#F7F7F2` | Màu nền chính |
| Soft Sage | `#E4EBDD` | Màu nền phụ |
| Sage Green | `#81977C` | Màu nhấn |
| Forest Green | `#48634F` | Nút thao tác chính |
| Charcoal | `#292D29` | Nội dung văn bản |

![Cream](https://img.shields.io/badge/Cream-F7F7F2?style=for-the-badge)
![Soft Sage](https://img.shields.io/badge/Soft_Sage-E4EBDD?style=for-the-badge)
![Sage](https://img.shields.io/badge/Sage-81977C?style=for-the-badge)
![Forest](https://img.shields.io/badge/Forest-48634F?style=for-the-badge)
![Charcoal](https://img.shields.io/badge/Charcoal-292D29?style=for-the-badge)

### 📊 Dashboard

Dashboard cung cấp cái nhìn tổng quan về công việc thông qua:

- Tổng số công việc.
- Công việc chưa thực hiện.
- Công việc đang thực hiện.
- Công việc đã hoàn thành.
- Thanh tiến độ hoàn thành.
- Biểu đồ phân bố trạng thái công việc.

---

## 04. Chức năng chính

### Quản lý công việc

- [x] Thêm công việc mới.
- [x] Hiển thị danh sách công việc.
- [x] Xem chi tiết công việc.
- [x] Cập nhật thông tin công việc.
- [x] Xóa công việc.
- [x] Đánh dấu hoàn thành nhanh.
- [x] Lọc theo trạng thái.
- [x] Lọc theo mức độ ưu tiên.

### Trải nghiệm người dùng

- [x] Tìm kiếm tiếng Việt có dấu và không dấu.
- [x] Sắp xếp danh sách công việc.
- [x] Cảnh báo công việc quá hạn.
- [x] Thống kê tiến độ tự động.
- [x] Hiển thị dạng bảng — Table View.
- [x] Hiển thị dạng thẻ — Card View.
- [x] Hiển thị dạng Kanban.
- [x] Chế độ Light Mode và Dark Mode.
- [x] Lựa chọn ngày theo định dạng DD/MM/YYYY.
- [x] Giao diện Responsive.

### Backend và triển khai

- [x] Xây dựng RESTful API bằng Express.js.
- [x] Phân chia Models, Controllers và Routes.
- [x] Kết nối MongoDB bằng Mongoose.
- [x] Kiểm tra dữ liệu đầu vào.
- [x] Xử lý lỗi và HTTP Status Code.
- [x] Kiểm thử API bằng Postman.
- [x] Quản lý mã nguồn bằng GitHub.
- [x] Lưu trữ dữ liệu trên MongoDB Atlas.
- [x] Triển khai ứng dụng lên Render.

---

## 05. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| HTML5 | Xây dựng cấu trúc giao diện |
| CSS3 | Thiết kế giao diện Notion Style |
| JavaScript | Xử lý tương tác và gọi API |
| Font Awesome | Hệ thống biểu tượng |
| Flatpickr | Lựa chọn ngày tháng |
| Node.js | Môi trường chạy JavaScript phía server |
| Express.js | Xây dựng RESTful API |
| MongoDB | Cơ sở dữ liệu NoSQL |
| Mongoose | Mô hình hóa và thao tác dữ liệu |
| dotenv | Quản lý biến môi trường |
| CORS | Hỗ trợ chia sẻ tài nguyên giữa các origin |
| Nodemon | Tự động khởi động lại server khi phát triển |
| Postman | Kiểm thử RESTful API |
| MongoDB Compass | Quản lý cơ sở dữ liệu trực quan |
| MongoDB Atlas | Cơ sở dữ liệu trên Cloud |
| GitHub | Quản lý mã nguồn |
| Render | Triển khai ứng dụng online |

---

## 06. Kiến trúc hệ thống

Ứng dụng được tổ chức theo mô hình Client–Server, phân tách giao diện, định tuyến, xử lý nghiệp vụ và cơ sở dữ liệu.

```mermaid
flowchart TD
    A["Người dùng"] --> B["Khoi Task Manager UI"]
    B <-->|"HTTP / JSON"| C["Express Server"]
    C --> D["Task Routes"]
    D --> E["Task Controller"]
    E --> F["Task Model - Mongoose"]
    F <--> G[("MongoDB")]
    H["Postman"] <-->|"RESTful API"| C

    style B fill:#E4EBDD,color:#292D29
    style C fill:#81977C,color:#FFFFFF
    style G fill:#48634F,color:#FFFFFF
```

### Luồng xử lý

1. Người dùng thao tác trên giao diện.
2. JavaScript gửi HTTP Request đến RESTful API.
3. Routes xác định endpoint tương ứng.
4. Controller xử lý yêu cầu và kiểm tra dữ liệu.
5. Model tương tác với MongoDB.
6. Server trả về JSON Response.
7. Giao diện cập nhật dữ liệu cho người dùng.

---

## 07. Cấu trúc thư mục

```text
QuanlyCV/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── screenshots/
│   └── 16 ảnh minh chứng
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── Readme.md
```

| Thành phần | Chức năng |
|---|---|
| config | Cấu hình kết nối cơ sở dữ liệu |
| controllers | Xử lý nghiệp vụ và phản hồi API |
| models | Định nghĩa cấu trúc dữ liệu |
| routes | Khai báo các API endpoint |
| public | Mã nguồn giao diện người dùng |
| screenshots | Hình ảnh minh chứng thực hiện |
| server.js | Khởi tạo và vận hành server |
| .env.example | Mẫu cấu hình biến môi trường |
| .gitignore | Loại trừ các file không cần đưa lên GitHub |

---

## 08. Cơ sở dữ liệu

### Database Information

| Thuộc tính | Giá trị |
|---|---|
| Database | `QuanlyCV` |
| Collection | `tasks` |
| Database Engine | MongoDB |
| Cloud Database | MongoDB Atlas |
| Dữ liệu mẫu ban đầu | 10 công việc |

### Task Schema

| Trường | Kiểu dữ liệu | Bắt buộc | Mô tả |
|---|---|---|---|
| _id | ObjectId | Tự động | Mã công việc |
| title | String | Có | Tên công việc |
| description | String | Không | Mô tả công việc |
| deadline | Date | Có | Thời hạn hoàn thành |
| priority | String | Không | Mức độ ưu tiên |
| status | String | Không | Trạng thái công việc |
| createdAt | Date | Tự động | Thời gian tạo |
| updatedAt | Date | Tự động | Thời gian cập nhật |

### Mức độ ưu tiên

| Giá trị | Ý nghĩa |
|---|---|
| `low` | 🟢 Thấp |
| `medium` | 🟡 Trung bình |
| `high` | 🔴 Cao |

### Trạng thái công việc

| Giá trị | Ý nghĩa |
|---|---|
| `pending` | Chưa thực hiện |
| `in-progress` | Đang thực hiện |
| `completed` | Đã hoàn thành |

### Dữ liệu trên MongoDB Local

<div align="center">

<img src="./screenshots/11-mongodb-data.png" width="100%" alt="MongoDB Local Data"/>

*Hình 11. Dữ liệu công việc được lưu trữ trong MongoDB Local.*

</div>

### Dữ liệu trên MongoDB Atlas

<div align="center">

<img src="./screenshots/13-mongodb-atlas.png" width="100%" alt="MongoDB Atlas Data"/>

*Hình 13. Dữ liệu được chuyển từ MongoDB Local lên MongoDB Atlas.*

</div>

---

## 09. Tài liệu RESTful API

### Base URL

**Localhost:**

```text
http://localhost:3000/api/tasks
```

**Production:**

```text
https://khoi-task-manager.onrender.com/api/tasks
```

### Danh sách API Endpoint

| Method | Endpoint | Chức năng | Status |
|---|---|---|---|
| GET | `/api/tasks` | Lấy tất cả công việc | 200 |
| GET | `/api/tasks/:id` | Lấy chi tiết công việc | 200 |
| POST | `/api/tasks` | Tạo công việc mới | 201 |
| PUT | `/api/tasks/:id` | Cập nhật công việc | 200 |
| DELETE | `/api/tasks/:id` | Xóa công việc | 200 |
| GET | `/api/tasks?status=completed` | Lọc công việc đã hoàn thành | 200 |
| GET | `/api/tasks?priority=high` | Lọc công việc ưu tiên cao | 200 |

### Ví dụ Request Body

**POST /api/tasks**

Content-Type: `application/json`

```json
{
    "title": "Hoàn thành bài tập RESTful API",
    "description": "Xây dựng và kiểm thử API quản lý công việc",
    "deadline": "2026-12-12",
    "priority": "high",
    "status": "pending"
}
```

### Ví dụ cập nhật công việc

**PUT /api/tasks/:id**

```json
{
    "title": "Hoàn thành bài tập RESTful API",
    "description": "Đã hoàn thành xây dựng và kiểm thử API",
    "deadline": "2026-12-12",
    "priority": "high",
    "status": "completed"
}
```

### HTTP Status Code

| Status Code | Ý nghĩa | Trường hợp sử dụng |
|---|---|---|
| 200 OK | Thành công | GET, PUT, DELETE |
| 201 Created | Tạo thành công | POST |
| 400 Bad Request | Yêu cầu không hợp lệ | Thiếu hoặc sai dữ liệu |
| 404 Not Found | Không tìm thấy | Công việc không tồn tại |
| 500 Internal Server Error | Lỗi server | Lỗi xử lý nội bộ |

---

## 10. Hướng dẫn cài đặt

### Yêu cầu môi trường

- Node.js.
- npm.
- MongoDB Community Server.
- MongoDB Compass.
- Git.
- Visual Studio Code hoặc trình soạn thảo tương đương.

### Bước 1 — Clone Repository

```bash
git clone https://github.com/lengockhoi-0601/NodeJS.git
```

### Bước 2 — Di chuyển đến thư mục dự án

```bash
cd NodeJS/Bai05/QuanlyCV
```

### Bước 3 — Cài đặt thư viện

```bash
npm install
```

### Bước 4 — Cấu hình biến môi trường

Tạo file `.env` từ file `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Nội dung file `.env`:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/QuanlyCV
```

Đảm bảo MongoDB Local đang hoạt động trước khi khởi chạy ứng dụng.

> File `.env` không được đưa lên GitHub nhằm bảo vệ thông tin kết nối và các dữ liệu cấu hình nhạy cảm.

### Bước 5 — Khởi chạy ứng dụng

Chế độ phát triển:

```bash
npm run dev
```

Hoặc chế độ thông thường:

```bash
npm start
```

### Bước 6 — Truy cập ứng dụng

| Nội dung | Đường dẫn |
|---|---|
| Website | http://localhost:3000 |
| Thông tin API | http://localhost:3000/api |
| Danh sách công việc | http://localhost:3000/api/tasks |

### Kết quả khởi chạy Server

<div align="center">

<img src="./screenshots/10-server-mongodb.png" width="100%" alt="Server and MongoDB Connection"/>

*Hình 10. Server khởi động và kết nối MongoDB thành công.*

</div>

---

## 11. Kiểm thử bằng Postman

Các API được kiểm thử bằng Postman nhằm kiểm tra chức năng CRUD, khả năng lọc dữ liệu và xử lý yêu cầu không hợp lệ.

### Tổng hợp kết quả kiểm thử

| STT | Test Case | Method | HTTP Status | Kết quả |
|---|---|---|---|---|
| 01 | Lấy tất cả công việc | GET | 200 | PASS |
| 02 | Lấy công việc theo ID | GET | 200 | PASS |
| 03 | Thêm công việc mới | POST | 201 | PASS |
| 04 | Cập nhật công việc | PUT | 200 | PASS |
| 05 | Xóa công việc | DELETE | 200 | PASS |
| 06 | Lọc theo trạng thái | GET | 200 | PASS |
| 07 | Lọc theo ưu tiên | GET | 200 | PASS |
| 08 | Dữ liệu không hợp lệ | POST | 400 | PASS |
| 09 | Công việc không tồn tại | GET | 404 | PASS |

### 11.1. GET — Lấy tất cả công việc

**Endpoint:** `GET /api/tasks`

**Kết quả:** 200 OK.

<img src="./screenshots/01-get-all-tasks.png" width="100%" alt="GET All Tasks"/>

*Hình 01. Kiểm thử API lấy danh sách công việc.*

### 11.2. GET — Lấy chi tiết công việc

**Endpoint:** `GET /api/tasks/:id`

**Kết quả:** 200 OK.

<img src="./screenshots/02-get-task-by-id.png" width="100%" alt="GET Task By ID"/>

*Hình 02. Kiểm thử API lấy công việc theo ID.*

### 11.3. POST — Tạo công việc

**Endpoint:** `POST /api/tasks`

**Kết quả:** 201 Created.

<img src="./screenshots/03-post-task.png" width="100%" alt="POST Task"/>

*Hình 03. Kiểm thử API thêm công việc mới.*

### 11.4. PUT — Cập nhật công việc

**Endpoint:** `PUT /api/tasks/:id`

**Kết quả:** 200 OK.

<img src="./screenshots/04-put-task.png" width="100%" alt="PUT Task"/>

*Hình 04. Kiểm thử API cập nhật công việc.*

### 11.5. DELETE — Xóa công việc

**Endpoint:** `DELETE /api/tasks/:id`

**Kết quả:** 200 OK.

<img src="./screenshots/05-delete-task.png" width="100%" alt="DELETE Task"/>

*Hình 05. Kiểm thử API xóa công việc.*

### 11.6. GET — Lọc theo trạng thái

**Endpoint:** `GET /api/tasks?status=completed`

**Kết quả:** 200 OK.

<img src="./screenshots/06-filter-status.png" width="100%" alt="Filter By Status"/>

*Hình 06. Lọc danh sách công việc đã hoàn thành.*

### 11.7. GET — Lọc theo mức độ ưu tiên

**Endpoint:** `GET /api/tasks?priority=high`

**Kết quả:** 200 OK.

<img src="./screenshots/07-filter-priority.png" width="100%" alt="Filter By Priority"/>

*Hình 07. Lọc danh sách công việc có mức ưu tiên cao.*

### 11.8. Kiểm thử dữ liệu không hợp lệ

**Endpoint:** `POST /api/tasks`

**Kết quả:** 400 Bad Request.

<img src="./screenshots/08-error-400.png" width="100%" alt="400 Bad Request"/>

*Hình 08. Kiểm thử khả năng kiểm tra dữ liệu đầu vào.*

### 11.9. Kiểm thử công việc không tồn tại

**Endpoint:** `GET /api/tasks/:id`

**Kết quả:** 404 Not Found.

<img src="./screenshots/09-error-404.png" width="100%" alt="404 Not Found"/>

*Hình 09. Kiểm thử trường hợp không tìm thấy công việc.*

---

## 12. Triển khai ứng dụng

Ứng dụng được triển khai trên Render và sử dụng MongoDB Atlas để lưu trữ dữ liệu trực tuyến.

### Kiến trúc triển khai

```mermaid
flowchart LR
    A["GitHub Repository"] -->|"Deploy"| B["Render Web Service"]
    C["Người dùng"] <-->|"HTTPS"| B
    B <-->|"MongoDB Connection"| D[("MongoDB Atlas")]

    style A fill:#292D29,color:#FFFFFF
    style B fill:#81977C,color:#FFFFFF
    style D fill:#48634F,color:#FFFFFF
```

### 12.1. MongoDB Atlas

- Tạo Cluster KhoiTaskManager.
- Tạo database QuanlyCV.
- Tạo collection tasks.
- Xuất dữ liệu từ MongoDB Local.
- Nhập 10 công việc vào MongoDB Atlas.
- Cấu hình Database User.
- Cấu hình IP Access List.
- Cấp quyền truy cập cho máy chủ Render.

### 12.2. Cấu hình Render

| Thuộc tính | Giá trị |
|---|---|
| Service Name | khoi-task-manager |
| Repository | lengockhoi-0601/NodeJS |
| Branch | main |
| Runtime | Node.js |
| Region | Oregon (US West) |
| Root Directory | Bai05/QuanlyCV |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |
| Environment Variable | MONGO_URI |
| Database | MongoDB Atlas |

<div align="center">

<img src="./screenshots/14-render-config.png" width="100%" alt="Render Configuration"/>

*Hình 14. Cấu hình Web Service trên Render.*

</div>

### 12.3. Biến môi trường Production

Biến môi trường được cấu hình trực tiếp trên Render.

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER/QuanlyCV
```

Thông tin tài khoản và mật khẩu thực tế không được công khai trong mã nguồn.

### 12.4. Triển khai thành công

<div align="center">

<img src="./screenshots/15-render-deploy.png" width="100%" alt="Render Deployment"/>

*Hình 15. Quá trình triển khai ứng dụng trên Render.*

</div>

### 12.5. Website hoạt động online

<div align="center">

[![Live Website](https://img.shields.io/badge/🌐_TRUY_CẬP_WEBSITE-48634F?style=for-the-badge)](https://khoi-task-manager.onrender.com/)

<img src="./screenshots/16-website-online.png" width="100%" alt="Khoi Task Manager Online"/>

*Hình 16. Khoi Task Manager hoạt động trực tuyến trên Render.*

</div>

> **Lưu ý:** Website sử dụng gói Render Free nên có thể cần thời gian khởi động lại sau một khoảng thời gian không có người truy cập.

> Đây là ứng dụng phục vụ học tập, chưa tích hợp xác thực người dùng. Không sử dụng để lưu trữ thông tin cá nhân nhạy cảm.

---

## 13. Kết quả thực hiện

### Tổng quan dữ liệu mẫu

<div align="center">

| Tổng công việc | Hoàn thành | Đang thực hiện | Chưa thực hiện |
|:---:|:---:|:---:|:---:|
| **10** | **4** | **2** | **4** |

![Progress](https://img.shields.io/badge/Tiến_độ_hoàn_thành-40%25-48634F?style=for-the-badge)

</div>

*Số liệu tại thời điểm chuẩn bị dữ liệu mẫu.*

### Phân bố công việc

```mermaid
pie showData
    title Trạng thái công việc
    "Đã hoàn thành" : 4
    "Đang thực hiện" : 2
    "Chưa thực hiện" : 4
```

### Tổng kết yêu cầu

| Nội dung | Kết quả |
|---|---|
| Xây dựng RESTful API | Hoàn thành |
| Thực hiện CRUD | Hoàn thành |
| Lọc dữ liệu theo trạng thái | Hoàn thành |
| Lọc dữ liệu theo ưu tiên | Hoàn thành |
| Kết nối MongoDB | Hoàn thành |
| Phân chia Models, Controllers, Routes | Hoàn thành |
| Xử lý HTTP Status Code | Đã triển khai |
| Kiểm thử API bằng Postman | 9 trường hợp |
| Thiết kế giao diện cá nhân | Hoàn thành |
| Quản lý mã nguồn GitHub | Hoàn thành |
| Triển khai MongoDB Atlas | Hoàn thành |
| Triển khai Render | Hoàn thành |
| Hình ảnh minh chứng | 16 ảnh |

### Kiến thức đạt được

Thông qua quá trình thực hiện bài tập, em đã củng cố và vận dụng các kiến thức:

- Xây dựng ứng dụng Backend bằng Node.js và Express.js.
- Thiết kế RESTful API theo các phương thức HTTP.
- Thao tác với cơ sở dữ liệu MongoDB.
- Tổ chức mã nguồn theo từng chức năng.
- Kết nối Frontend với Backend thông qua Fetch API.
- Kiểm thử và xử lý lỗi bằng Postman.
- Sử dụng GitHub để quản lý mã nguồn.
- Cấu hình cơ sở dữ liệu Cloud.
- Triển khai ứng dụng thực tế lên Internet.

Trong quá trình triển khai, em cũng gặp một số khó khăn liên quan đến kết nối TLS và quyền truy cập MongoDB Atlas. Thông qua việc kiểm tra kết nối mạng, cấu hình IP Access List và bổ sung địa chỉ IP outbound của Render, em đã có thêm kinh nghiệm xử lý các vấn đề phát sinh khi triển khai ứng dụng thực tế.

---

## 14. Định hướng phát triển

Trong tương lai, Khoi Task Manager có thể được mở rộng với những chức năng sau:

- [ ] Đăng ký và đăng nhập tài khoản.
- [ ] Xác thực người dùng bằng JWT.
- [ ] Phân quyền và quản lý dữ liệu theo tài khoản.
- [ ] Kéo thả công việc trong Kanban Board.
- [ ] Nhắc nhở công việc sắp đến hạn.
- [ ] Quản lý danh mục công việc.
- [ ] Tích hợp lịch làm việc.
- [ ] Thống kê năng suất theo tuần và tháng.
- [ ] Xuất báo cáo công việc.
- [ ] Phát triển thành Progressive Web App.

Mục tiêu là từng bước hoàn thiện ứng dụng thành một không gian quản lý công việc cá nhân có thể sử dụng thường xuyên trong học tập và cuộc sống.

---

## 15. Lời kết

Khoi Task Manager không chỉ là một bài tập thực hành về RESTful API mà còn là một sản phẩm thể hiện quá trình học tập, tìm hiểu và vận dụng kiến thức lập trình của bản thân.

Từ việc xây dựng Backend, thiết kế giao diện, kiểm thử API đến triển khai ứng dụng trên Internet, mỗi bước thực hiện đều giúp em hiểu rõ hơn về quy trình phát triển một ứng dụng Web hoàn chỉnh.

Em hy vọng sản phẩm này sẽ là nền tảng để tiếp tục phát triển những dự án lớn hơn trong tương lai.

Em xin chân thành cảm ơn giảng viên đã hướng dẫn và tạo điều kiện để em thực hiện bài tập này.

---

<div align="center">

# 🌿 K.

### KHOI WORKSPACE

**Designed for a better everyday.**

*One day at a time.*

---

Developed by **Lê Ngọc Khôi**

**CDCNTT18B16 · 2026**

[![GitHub](https://img.shields.io/badge/GitHub-292D29?style=for-the-badge&logo=github)](https://github.com/lengockhoi-0601)
[![Website](https://img.shields.io/badge/Website-48634F?style=for-the-badge)](https://khoi-task-manager.onrender.com/)
[![API](https://img.shields.io/badge/RESTful_API-81977C?style=for-the-badge)](https://khoi-task-manager.onrender.com/api/tasks)

*Small steps today. Great things tomorrow.*

© 2026 Khoi Workspace

</div>

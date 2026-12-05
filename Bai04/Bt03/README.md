# KHOI ACCESS SYSTEM

### HỆ THỐNG GIÁM SÁT TRUY CẬP WEBSITE

\<p align="center">
&#x20; \<strong>Node.js · Express.js · HTML · CSS · JavaScript\</strong>
\</p>

\<p align="center">
&#x20; \<a href="[https://khoi-access-system.onrender.com/](https://khoi-access-system.onrender.com/)">
&#x20;   \<strong>🌐 TRUY CẬP WEBSITE\</strong>
&#x20; \</a>
\</p>

---

## 1. Giới thiệu dự án

**KHOI ACCESS SYSTEM** là dự án xây dựng hệ thống giám sát truy cập website sử dụng Node.js và Express.js.

Hệ thống cho phép ghi nhận hoạt động truy cập, thống kê số lượng request, theo dõi trạng thái phản hồi HTTP và bảo vệ khu vực quản trị bằng mã truy cập.

Dự án được xây dựng nhằm thực hành kiến thức về Express Framework, Middleware, Routing và triển khai ứng dụng web trên nền tảng Render.

## 2. Thông tin sinh viên

| Thông tin           | Nội dung                                     |
| ------------------- | -------------------------------------------- |
| Họ và tên           | Lê Ngọc Khôi                                 |
| Mã sinh viên        | CDCNTT18B16                                  |
| Bài thực hành       | Bài 03 – Xây dựng hệ thống giám sát truy cập |
| Công nghệ chính     | Node.js, Express.js                          |
| Nền tảng triển khai | Render                                       |

## 3. Công nghệ sử dụng

- **Node.js:** Môi trường thực thi JavaScript phía máy chủ.
- **Express.js:** Framework xây dựng ứng dụng web và API.
- **HTML5:** Xây dựng cấu trúc giao diện.
- **CSS3:** Thiết kế giao diện, hiệu ứng và hoạt ảnh.
- **JavaScript:** Xử lý dữ liệu và tương tác phía trình duyệt.
- **Dotenv:** Quản lý biến môi trường.
- **Render:** Nền tảng triển khai ứng dụng trực tuyến.
- **GitHub:** Quản lý mã nguồn dự án.

## 4. Các chức năng chính

### 4.1. Trang chủ – `/`

Giới thiệu hệ thống KHOI ACCESS SYSTEM và các chức năng chính.

### 4.2. Trang tin tức – `/news`

Hiển thị các nội dung giới thiệu về công nghệ Node.js, Express.js, Middleware và giám sát hệ thống.

### 4.3. Trang quản trị – `/admin`

- Yêu cầu mã truy cập để vào khu vực quản trị.
- Nếu chưa nhập mã, hệ thống hiển thị giao diện đăng nhập.
- Nếu nhập sai mã, hệ thống trả về HTTP 403.
- Nếu nhập đúng mã, hệ thống hiển thị Dashboard quản trị.

Mã truy cập được cấu hình thông qua biến môi trường `ADMIN_CODE`.

### 4.4. Trang thống kê – `/stats`

Hiển thị dữ liệu giám sát truy cập:

- Tổng số request.
- Số request thành công (HTTP 200).
- Số request bị từ chối (HTTP 403).
- Số request không tìm thấy (HTTP 404).
- Biểu đồ trực quan và trạng thái hệ thống.

Dữ liệu được cập nhật định kỳ thông qua API.

### 4.5. API Explorer – `/api`

Cung cấp giao diện trực quan để theo dõi API, xem dữ liệu JSON và trạng thái phản hồi.

### 4.6. API thống kê – `/api/stats`

Trả về dữ liệu thống kê dưới định dạng JSON.

Ví dụ:

```json
{
  "totalRequests": 10,
  "successRequests": 8,
  "forbiddenRequests": 1,
  "notFoundRequests": 1
}
```

*Số liệu trên chỉ là ví dụ minh họa. Dữ liệu thực tế thay đổi theo hoạt động truy cập.*

### 4.7. Middleware giám sát

Hệ thống sử dụng hai Middleware chính:

**Logger Middleware**

- Ghi nhận thời gian truy cập.
- Ghi nhận HTTP Method.
- Ghi nhận URL được truy cập.
- Hiển thị thông tin trên Server Logs.

**Request Counter Middleware**

- Đếm tổng số request.
- Phân loại request theo HTTP Status 200, 403 và 404.
- Theo dõi số lượt truy cập trong quá trình server hoạt động.

### 4.8. Xử lý lỗi HTTP

- HTTP 200: Truy cập thành công.
- HTTP 403: Truy cập bị từ chối.
- HTTP 404: Không tìm thấy trang yêu cầu.

## 5. Đường dẫn hệ thống

| Đường dẫn                  | Chức năng                                                             |
| -------------------------- | --------------------------------------------------------------------- |
| `/`                        | Trang chủ                                                             |
| `/news`                    | Trang tin tức                                                         |
| `/admin`                   | Đăng nhập quản trị                                                    |
| `/admin?code=KHOI2026`     | Truy cập Dashboard bằng mã mặc định khi chưa cấu hình biến môi trường |
| `/stats`                   | Thống kê hệ thống                                                     |
| `/api`                     | Giao diện API Explorer                                                |
| `/api/stats`               | API dữ liệu thống kê                                                  |
| `/admin?code=SAI`          | Kiểm tra lỗi HTTP 403                                                 |
| `/duong-dan-khong-ton-tai` | Kiểm tra lỗi HTTP 404                                                 |

**Lưu ý:** Không sử dụng mã truy cập mặc định trên website công khai. Hãy cấu hình `ADMIN_CODE` riêng trên Render.

## 6. Cấu trúc thư mục dự án

```text
Bt03/
│
├── middleware/
│   ├── logger.js
│   └── requestCounter.js
│
├── public/
│   └── style.css
│
├── views/
│   ├── home.html
│   ├── news.html
│   ├── admin-login.html
│   ├── admin.html
│   ├── stats.html
│   ├── api.html
│   ├── 403.html
│   └── 404.html
│
├── images/
│   ├── 01-trang-chu.png
│   ├── 02-tin-tuc.png
│   ├── 03-dang-nhap-admin.png
│   ├── 04-quan-tri.png
│   ├── 05-thong-ke.png
│   ├── 06-loi-403.png
│   ├── 07-loi-404.png
│   ├── 08-server-logs.png
│   ├── 09-api-stats.png
│   ├── 10-render-config.png
│   ├── 11-render-environment.png
│   ├── 12-render-deploy.png
│   └── 13-website-online.png
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 7. Hướng dẫn cài đặt và chạy trên máy tính

### Bước 1: Clone dự án

```bash
git clone LINK_GITHUB_CUA_BAN
```

### Bước 2: Di chuyển vào thư mục dự án

```bash
cd NodeJS/Bai04/Bt03
```

Điều chỉnh đường dẫn theo vị trí thực tế của repository.

### Bước 3: Cài đặt thư viện

```bash
npm install
```

### Bước 4: Tạo file `.env`

```env
ADMIN_CODE=KHOI2026
PORT=3000
```

### Bước 5: Khởi động server

```bash
npm start
```

### Bước 6: Truy cập website

```text
http://localhost:3000
```

## 8. Triển khai website trên Render

Dự án được triển khai bằng Render Web Service.

**Cấu hình triển khai:**

| Thuộc tính     | Giá trị            |
| -------------- | ------------------ |
| Service Name   | khoi-access-system |
| Environment    | Node               |
| Branch         | main               |
| Root Directory | Bai04/Bt03         |
| Build Command  | npm install        |
| Start Command  | npm start          |
| Instance Type  | Free               |

**Biến môi trường trên Render:**

| Key        | Value                                     |
| ---------- | ----------------------------------------- |
| ADMIN_CODE | Mã truy cập do người triển khai thiết lập |
| NODE_ENV   | production                                |

Render tự cấp biến `PORT` cho ứng dụng.

### Website đã triển khai

🌐 **Website:** [https://khoi-access-system.onrender.com/](https://khoi-access-system.onrender.com/)

## 9. Hình ảnh minh chứng

Các hình ảnh minh chứng được lưu trong thư mục `images/`.

### 9.1. Giao diện website

**Trang chủ**



**Trang tin tức**



**Trang đăng nhập quản trị**



**Dashboard quản trị**



**Trang thống kê**



### 9.2. Kiểm tra chức năng

**Lỗi HTTP 403 – Truy cập bị từ chối**



**Lỗi HTTP 404 – Không tìm thấy trang**



**Server Logs – Nhật ký truy cập**



**API thống kê JSON**



### 9.3. Triển khai Render

**Cấu hình Web Service**



**Biến môi trường**



**Kết quả Deploy**



**Website hoạt động trực tuyến**



## 10. Kết quả đạt được

Sau khi hoàn thành dự án, hệ thống đã triển khai được các chức năng:

- Xây dựng website bằng Express Framework.
- Sử dụng Middleware để ghi nhật ký và đếm request.
- Xây dựng hệ thống thống kê truy cập.
- Bảo vệ trang quản trị bằng mã truy cập.
- Xử lý các trạng thái HTTP 200, 403 và 404.
- Xây dựng API trả về dữ liệu JSON.
- Triển khai website lên nền tảng Render.
- Quản lý mã nguồn bằng Git và GitHub.

## 11. Hướng phát triển

- Bổ sung hệ thống đăng nhập quản trị bằng tài khoản và mật khẩu.
- Lưu trữ lịch sử truy cập vào cơ sở dữ liệu.
- Xây dựng biểu đồ thống kê theo ngày và tháng.
- Phân tích địa chỉ IP và hành vi truy cập.
- Bổ sung phân quyền người dùng.
- Nâng cấp hệ thống bảo mật.

---

\<p align="center">   \<strong>KHOI ACCESS SYSTEM\</strong>\<br>   Developed by Lê Ngọc Khôi\<br>   Student ID: CDCNTT18B16 \</p>

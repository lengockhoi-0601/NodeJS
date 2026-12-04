# Bài 01 – Xây dựng website giới thiệu cá nhân

> Bài thực hành môn **Bài 4: Xây dựng web với Express Framework**

| Thông tin | Nội dung |
|---|---|
| Sinh viên | **Lê Ngọc Khôi** |
| Ngành học | Công nghệ thông tin |
| Công nghệ | Node.js, Express.js, HTML5, CSS3 |
| Thư mục bài nộp | `NodeJS/Bai04/Bt01` |

## 1. Giới thiệu dự án

Đây là website portfolio cá nhân được xây dựng bằng Node.js và Express.js. Website giới thiệu thông tin cá nhân, kỹ năng, các dự án và thông tin liên hệ. Giao diện sử dụng phong cách hiện đại, tông màu tối và có khả năng hiển thị trên máy tính, máy tính bảng và điện thoại.

### Chức năng và các trang

| Đường dẫn | Nội dung |
|---|---|
| `/` | Trang chủ – giới thiệu tổng quan |
| `/about` | Thông tin giới thiệu cá nhân |
| `/skills` | Kỹ năng và công nghệ đang học |
| `/projects` | Danh sách dự án tiêu biểu |
| `/contact` | Thông tin liên hệ |
| Đường dẫn không hợp lệ | Trang thông báo lỗi HTTP 404 |

## 2. Công nghệ sử dụng

- **Node.js:** môi trường chạy JavaScript phía máy chủ.
- **Express.js:** xây dựng máy chủ web và định nghĩa các route.
- **HTML5:** xây dựng cấu trúc nội dung các trang.
- **CSS3:** thiết kế giao diện, bố cục và khả năng responsive.

## 3. Cấu trúc thư mục

```text
Bt01/
├── app.js                 # Khởi tạo Express, khai báo route và xử lý 404
├── package.json           # Thông tin dự án và các lệnh npm
├── package-lock.json      # Phiên bản thư viện đã cài (được tạo sau npm install)
├── README.md              # Tài liệu mô tả và hướng dẫn dự án
├── .gitignore             # Các tệp/thư mục không đưa lên Git
├── public/
│   └── css/
│       └── style.css      # CSS dùng chung cho website
├── views/
│   ├── index.html         # Trang chủ
│   ├── about.html         # Trang giới thiệu
│   ├── skills.html        # Trang kỹ năng
│   ├── projects.html      # Trang dự án
│   ├── contact.html       # Trang liên hệ
│   └── 404.html           # Trang lỗi không tìm thấy
└── images/                # Ảnh minh chứng bài thực hành
```

## 4. Cài đặt và chạy website trên máy cá nhân

### Yêu cầu

- Đã cài đặt [Node.js](https://nodejs.org/) (npm được cài kèm theo).
- Terminal/CMD đang mở tại thư mục `Bt01`.

### Các bước thực hiện

**Bước 1.** Cài đặt các thư viện cần thiết:

```bash
npm install
```

**Bước 2.** Khởi động máy chủ Express:

```bash
npm start
```

Khi chạy thành công, Terminal hiển thị thông báo tương tự:

```text
Khoi Portfolio đang chạy tại http://localhost:3000
```

**Bước 3.** Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

Để kiểm tra các trang khác, lần lượt truy cập `/about`, `/skills`, `/projects`, `/contact`. Có thể thử một đường dẫn không tồn tại, ví dụ `/test-404`, để kiểm tra trang lỗi 404.

Để dừng máy chủ, quay lại Terminal và nhấn `Ctrl + C`.

## 5. Ảnh minh chứng chạy trên localhost

Các ảnh bên dưới được lưu trong thư mục `images/`. Sau khi chụp ảnh thực tế, đặt tên tệp đúng như bên dưới để ảnh tự hiển thị trong README.

### 5.1. Terminal và các trang website

**01 – Terminal chạy ứng dụng thành công**

![Terminal chạy ứng dụng](images/01-terminal.png)

**02 – Trang chủ**

![Trang chủ](images/02-home.png)

**03 – Trang giới thiệu**

![Trang giới thiệu](images/03-about.png)

**04 – Trang kỹ năng**

![Trang kỹ năng](images/04-skills.png)

**05 – Trang dự án**

![Trang dự án](images/05-projects.png)

**06 – Trang liên hệ**

![Trang liên hệ](images/06-contact.png)

**07 – Trang lỗi 404**

![Trang lỗi 404](images/07-404.png)

## 6. Khảo sát và triển khai website lên hosting

Một số nền tảng có thể dùng để triển khai ứng dụng Node.js/Express:

- [Render](https://render.com/)
- [Railway](https://railway.com/)
- [Vercel](https://vercel.com/)

Trong phạm vi bài thực hành này, hướng dẫn triển khai tham khảo sử dụng **Render Web Service**. Chính sách gói miễn phí, giới hạn tài nguyên và điều kiện sử dụng của các nền tảng có thể thay đổi; cần kiểm tra thông tin hiện hành trước khi triển khai.

### Các bước triển khai tham khảo trên Render

1. Đưa mã nguồn dự án lên một repository trên GitHub.
2. Đăng nhập Render và tạo **New Web Service**.
3. Kết nối repository GitHub chứa dự án.
4. Chọn thư mục gốc của dự án nếu repository chứa nhiều bài thực hành.
5. Thiết lập lệnh cài đặt (**Build Command**):

   ```bash
   npm install
   ```

6. Thiết lập lệnh chạy (**Start Command**):

   ```bash
   npm start
   ```

7. Chọn cấu hình dịch vụ phù hợp và nhấn Deploy.
8. Sau khi triển khai hoàn tất, mở URL Render cung cấp và kiểm tra các trang của website.

Ứng dụng sử dụng `process.env.PORT` khi hosting cấp cổng chạy, vì vậy không cần cố định cổng 3000 trên môi trường triển khai.

**Đường dẫn website sau khi triển khai:** [https://le-ngoc-khoi-portfolio.onrender.com/](https://le-ngoc-khoi-portfolio.onrender.com/)

Website đã được triển khai trên Render. Có thể mở liên kết phía trên để kiểm tra trang chủ; các đường dẫn `/about`, `/skills`, `/projects` và `/contact` được phục vụ bởi ứng dụng Express.

## 7. Ảnh minh chứng triển khai hosting

Chỉ bổ sung các ảnh này sau khi đã thực sự cấu hình và Deploy website trên Render.

**08 – Cấu hình Render Web Service**

![Cấu hình Render](images/08-render-config.png)

**09 – Quá trình Deploy hoàn tất**

![Deploy thành công](images/09-render-deploy.png)

**10 – Website hoạt động bằng URL hosting**

![Website trên Render](images/10-render-website.png)

## 8. Kết luận

Qua bài thực hành, em đã tìm hiểu quy trình xây dựng một website cơ bản bằng Node.js và Express.js: khởi tạo dự án, cài đặt thư viện, tạo máy chủ, định nghĩa các route, phục vụ tệp tĩnh, xử lý trang lỗi HTTP 404 và tìm hiểu quy trình triển khai ứng dụng lên hosting. Bài thực hành giúp củng cố kiến thức về lập trình web phía máy chủ và tổ chức mã nguồn dự án.

---

**Lưu ý trước khi nộp bài:**

- Thay email, liên kết GitHub và các thông tin mẫu trong website bằng thông tin phù hợp.
- Kiểm tra nội dung kỹ năng và dự án để bảo đảm đúng với thực tế.
- Chụp ảnh minh chứng thật, lưu đúng tên tệp trong `images/`.
- Cập nhật URL hosting thật sau khi Deploy thành công; không để nguyên dòng thông báo chưa cập nhật nếu bài yêu cầu có website online.

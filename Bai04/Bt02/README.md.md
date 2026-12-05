# KHOI TECH — Website tra cứu sản phẩm công nghệ

<p align="center">
  <strong>CURATED DIGITAL GOODS</strong><br>
  Website tra cứu sản phẩm được xây dựng bằng Node.js và Express.js
</p>

<p align="center">
  <a href="https://khoi-tech.onrender.com/"><strong>Truy cập website KHOI TECH</strong></a>
</p>

---

## 1. Giới thiệu dự án

**KHOI TECH** là website tra cứu sản phẩm công nghệ được xây dựng trong học phần **Bài 4 – Xây dựng web với Express Framework**, bài thực hành **Bài 02 – Xây dựng website tra cứu sản phẩm**.

Website cung cấp danh sách sản phẩm công nghệ, trang xem thông tin chi tiết, chức năng tìm kiếm theo tên và lọc sản phẩm theo mức giá tối đa. Giao diện được thiết kế theo phong cách hiện đại, tông màu tối, tập trung vào hình ảnh và thông tin sản phẩm.

### Thông tin thực hiện

| Nội dung | Thông tin |
|---|---|
| Sinh viên | **Lê Ngọc Khôi** |
| Mã sinh viên | **CDCNTT18B16** |
| Học phần | Bài 4 – Xây dựng web với Express Framework |
| Bài thực hành | Bài 02 – Website tra cứu sản phẩm |
| Tên dự án | KHOI TECH |
| Công nghệ chính | Node.js, Express.js, EJS, HTML, CSS |
| Nền tảng triển khai | Render |

## 2. Website trực tuyến

**Đường dẫn website:** [https://khoi-tech.onrender.com/](https://khoi-tech.onrender.com/)

Có thể truy cập trực tiếp các chức năng qua những đường dẫn sau:

| Chức năng | Đường dẫn |
|---|---|
| Trang chủ | [https://khoi-tech.onrender.com/](https://khoi-tech.onrender.com/) |
| Danh sách sản phẩm | [https://khoi-tech.onrender.com/products](https://khoi-tech.onrender.com/products) |
| Chi tiết sản phẩm SP001 | [https://khoi-tech.onrender.com/products/SP001](https://khoi-tech.onrender.com/products/SP001) |
| Tìm kiếm sản phẩm Laptop | [https://khoi-tech.onrender.com/search?name=Laptop](https://khoi-tech.onrender.com/search?name=Laptop) |
| Lọc sản phẩm tối đa 1.000.000 đồng | [https://khoi-tech.onrender.com/filter?maxPrice=1000000](https://khoi-tech.onrender.com/filter?maxPrice=1000000) |
| Kiểm tra mã sản phẩm không tồn tại | [https://khoi-tech.onrender.com/products/SAI123](https://khoi-tech.onrender.com/products/SAI123) |

> Lưu ý: Nếu dịch vụ Render sử dụng gói miễn phí và đang ở trạng thái nghỉ, lần truy cập đầu tiên có thể cần chờ ứng dụng khởi động.

## 3. Chức năng chính

- **Hiển thị danh sách sản phẩm:** trình bày các sản phẩm cùng mã, tên, giá và danh mục.
- **Xem chi tiết sản phẩm:** tra cứu thông tin theo mã sản phẩm.
- **Tìm kiếm theo tên:** nhận từ khóa qua query string `name`, không phân biệt chữ hoa và chữ thường.
- **Lọc theo giá:** hiển thị những sản phẩm có giá nhỏ hơn hoặc bằng mức `maxPrice`.
- **Xử lý dữ liệu không tìm thấy:** thông báo phù hợp khi mã sản phẩm không tồn tại hoặc đường dẫn không hợp lệ.
- **Giao diện responsive:** hỗ trợ hiển thị trên màn hình máy tính và thiết bị di động.

Dữ liệu mẫu gồm **12 sản phẩm công nghệ**, thuộc các nhóm Laptop, Điện thoại, Phụ kiện, Màn hình và Lưu trữ.

## 4. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| Node.js | Môi trường chạy JavaScript phía máy chủ |
| Express.js | Xây dựng máy chủ và định nghĩa các tuyến đường (routes) |
| EJS | Tạo giao diện động từ dữ liệu sản phẩm |
| HTML5 | Xây dựng cấu trúc trang web |
| CSS3 | Thiết kế giao diện và bố cục responsive |
| Render | Triển khai website lên Internet |

## 5. Cài đặt và chạy dự án trên máy tính

### Yêu cầu

- Đã cài đặt Node.js và npm.
- Đã tải mã nguồn dự án về máy.

### Các bước thực hiện

**Bước 1: Mở thư mục dự án**

Mở thư mục `Bt02` bằng Visual Studio Code, sau đó mở Terminal tại thư mục này.

**Bước 2: Cài đặt các thư viện**

```bash
npm install
```

**Bước 3: Khởi động website**

```bash
npm start
```

**Bước 4: Truy cập website trên trình duyệt**

Mở địa chỉ:

```text
http://localhost:3000
```

Để xem danh sách sản phẩm, truy cập:

```text
http://localhost:3000/products
```

## 6. Các tuyến đường (Routes)

| Phương thức | Route | Mô tả |
|---|---|---|
| GET | `/` | Hiển thị trang chủ |
| GET | `/products` | Hiển thị danh sách sản phẩm |
| GET | `/products/:id` | Hiển thị chi tiết sản phẩm theo mã |
| GET | `/search?name=...` | Tìm kiếm sản phẩm theo tên |
| GET | `/filter?maxPrice=...` | Lọc sản phẩm theo giá tối đa |
| GET | Đường dẫn không hợp lệ | Hiển thị trang thông báo 404 |

### Ví dụ kiểm tra chức năng

```text
/products
/products/SP001
/search?name=Laptop
/filter?maxPrice=1000000
/products/SAI123
```

- Từ khóa `Laptop` khớp với các sản phẩm laptop trong dữ liệu mẫu.
- Mức giá `1000000` giúp kiểm tra chức năng lọc các sản phẩm có giá không vượt quá một triệu đồng.
- Mã `SAI123` không có trong dữ liệu, dùng để kiểm tra trường hợp không tìm thấy sản phẩm.

## 7. Cấu trúc thư mục

```text
Bt02/
├── app.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
│
├── images/                         # Ảnh chụp minh chứng
│   ├── 01-terminal.png
│   ├── 02-products.png
│   ├── 03-product-detail.png
│   ├── 04-search.png
│   ├── 05-filter.png
│   ├── 06-not-found.png
│   ├── 07-render-config.png
│   ├── 08-render-deploy.png
│   └── 09-render-website.png
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── products/
│           ├── sp001.jpg
│           ├── sp002.jpg
│           ├── ...
│           └── sp012.jpg
│
└── views/
    ├── index.ejs
    ├── products.ejs
    ├── product-card.ejs
    ├── detail.ejs
    ├── results.ejs
    ├── not-found.ejs
    ├── partials-header.ejs
    └── partials-footer.ejs
```

**Phân biệt hai thư mục ảnh:**
- `images/`: chứa ảnh chụp màn hình minh chứng để đưa vào README.
- `public/images/products/`: chứa ảnh sản phẩm được website sử dụng.

## 8. Hình ảnh minh chứng

Các ảnh bên dưới được liên kết tương đối từ thư mục `images/`. Hãy giữ đúng tên file và đặt ảnh vào đúng thư mục để GitHub hiển thị được.

### 8.1. Chạy chương trình và kiểm tra các chức năng

**Ảnh 01 – Khởi động server thành công**

![01 - Terminal](images/01-terminal.png)

**Ảnh 02 – Danh sách sản phẩm**

![02 - Danh sách sản phẩm](images/02-products.png)

**Ảnh 03 – Chi tiết sản phẩm**

![03 - Chi tiết sản phẩm](images/03-product-detail.png)

**Ảnh 04 – Tìm kiếm sản phẩm**

![04 - Tìm kiếm sản phẩm](images/04-search.png)

**Ảnh 05 – Lọc sản phẩm theo giá**

![05 - Lọc sản phẩm](images/05-filter.png)

**Ảnh 06 – Xử lý sản phẩm không tồn tại / trang 404**

![06 - Sản phẩm không tồn tại](images/06-not-found.png)

### 8.2. Triển khai website trên Render

**Ảnh 07 – Cấu hình dịch vụ Render**

![07 - Render config](images/07-render-config.png)

**Ảnh 08 – Quá trình deploy trên Render**

![08 - Render deploy](images/08-render-deploy.png)

**Ảnh 09 – Website KHOI TECH sau khi triển khai**

![09 - Website Render](images/09-render-website.png)

## 9. Triển khai trên Render

Website được triển khai dưới dạng **Web Service** trên Render và liên kết với repository GitHub.

Cấu hình triển khai:

| Thuộc tính | Giá trị |
|---|---|
| Service Type | Web Service |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free (nếu chọn gói miễn phí) |

**Root Directory:**
- Nếu repository có thư mục dự án nằm bên trong, đặt Root Directory trỏ đến đúng thư mục chứa `app.js` và `package.json`.
- Nếu repository được tạo trực tiếp từ thư mục `Bt02`, để trống Root Directory.

Sau khi Render hoàn tất quá trình build và deploy, website được truy cập tại:

**[https://khoi-tech.onrender.com/](https://khoi-tech.onrender.com/)**

## 10. Kết luận

Thông qua bài thực hành, em đã vận dụng Node.js và Express.js để xây dựng website tra cứu sản phẩm công nghệ. Dự án hoàn thành các chức năng chính gồm hiển thị danh sách, xem chi tiết, tìm kiếm theo tên, lọc theo giá và xử lý trường hợp không tìm thấy dữ liệu. Website cũng đã được triển khai trên Render để có thể truy cập trực tuyến.

---

<p align="center">
  <strong>KHOI TECH</strong><br>
  <sub>CURATED DIGITAL GOODS · Express Framework Practice</sub>
</p>

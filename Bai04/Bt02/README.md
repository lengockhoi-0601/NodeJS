# KHOI TECH — Website tra cứu sản phẩm công nghệ

Website tra cứu sản phẩm được xây dựng bằng **Node.js, Express Framework và EJS**, thiết kế theo phong cách dark editorial / neo-tech với nhận diện cá nhân **KHOI TECH**.

## Thông tin dự án
- Tác giả: Lê Ngọc Khôi
- Học phần: Bài 4 — Xây dựng web với Express Framework
- Bài thực hành: Bài 02 — Website tra cứu sản phẩm
- Dữ liệu mẫu: 12 sản phẩm công nghệ, mỗi sản phẩm có mã, tên, giá và danh mục.

## Chức năng theo đề bài
- `GET /products`: hiển thị danh sách sản phẩm.
- `GET /products/:id`: hiển thị chi tiết theo mã sản phẩm.
- `GET /search?name=...`: tìm kiếm sản phẩm theo tên.
- `GET /filter?maxPrice=...`: lọc sản phẩm theo giá tối đa.
- Xử lý mã sản phẩm không tồn tại và đường dẫn không hợp lệ bằng trang 404.

## Cài đặt và chạy tại máy
Yêu cầu Node.js (khuyến nghị bản LTS).

```bash
npm install
npm start
```

Mở trình duyệt tại `http://localhost:3000`.

## Một số URL kiểm tra
- Trang chủ: `http://localhost:3000/`
- Danh sách: `http://localhost:3000/products`
- Chi tiết: `http://localhost:3000/products/SP001`
- Tìm kiếm: `http://localhost:3000/search?name=laptop`
- Lọc giá: `http://localhost:3000/filter?maxPrice=10000000`
- Mã không tồn tại: `http://localhost:3000/products/SP999`

## Cấu trúc thư mục
```text
Bt02-Product-Lookup/
├── app.js
├── package.json
├── README.md
├── views/
│   ├── index.ejs
│   ├── products.ejs
│   ├── product-card.ejs
│   ├── detail.ejs
│   ├── results.ejs
│   ├── not-found.ejs
│   ├── partials-header.ejs
│   └── partials-footer.ejs
└── public/
    └── css/style.css
```

## Deploy Render
- Tạo **Web Service** và kết nối repository GitHub.
- Nếu repository chứa thư mục dự án lồng bên trong, đặt Root Directory đúng tới `NodeJS/Bai04/Bt02`; nếu repository gốc chính là thư mục dự án thì để trống.
- Build Command: `npm install`
- Start Command: `npm start`
- Không cần Environment Variables cho phiên bản cơ bản này.
- Sau khi deploy thành công, mở URL `.onrender.com` và kiểm tra các đường dẫn ở trên.

## Ảnh minh chứng đề xuất
Lưu ảnh chụp màn hình vào thư mục `images/`:
- `01-terminal.png` — chạy server thành công.
- `02-home.png` — trang chủ KHOI TECH.
- `03-products.png` — danh sách sản phẩm.
- `04-detail.png` — trang chi tiết.
- `05-search.png` — kết quả tìm kiếm.
- `06-filter.png` — kết quả lọc giá.
- `07-not-found.png` — trường hợp không tìm thấy.
- `08-render-config.png` — cấu hình Render.
- `09-render-live.png` — website sau khi deploy.

**Lưu ý:** URL Render thực tế được cấp sau khi deploy; bổ sung URL đó vào báo cáo sau khi có.


## Hinh anh san pham that

Dat 12 anh vao `public/images/products/` va dat ten `sp001.jpg` den `sp012.jpg`. Cac duong dan anh da duoc khai bao san trong `app.js`; anh se hien thi o the san pham, trang chi tiet va muc san pham lien quan. Neu anh la PNG/WebP, sua phan mo rong trong thuoc tinh `image` cua san pham trong `app.js` cho dung voi ten file.

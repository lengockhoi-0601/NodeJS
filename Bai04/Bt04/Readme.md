
# Bài 04. Xây dựng ứng dụng tính điểm học tập

<div align="center">

# KHOI ELECTRONICS
## GR–04 | RETRO ACADEMIC CALCULATOR

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-343A33?style=for-the-badge&logo=express&logoColor=white)
![Pug](https://img.shields.io/badge/Pug-A86454?style=for-the-badge&logo=pug&logoColor=white)
![Render](https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render&logoColor=white)

![Version](https://img.shields.io/badge/REV-1.2-E58C45)
![Hosting](https://img.shields.io/badge/Hosting-Render_Free-596B4B)

**[TRUY CẬP ỨNG DỤNG](https://khoi-calculator.onrender.com/)**

</div>

---

## 1. Thông tin sinh viên

| Thông tin | Nội dung |
|---|---|
| Họ và tên | Lê Ngọc Khôi |
| Mã số sinh viên | CDCNTT18B16 |
| Môn học | NodeJS |
| Bài tập | Bài 04. Xây dựng ứng dụng tính điểm học tập |
| Tên ứng dụng | KHOI ELECTRONICS GR-04 |
| Chủ đề thiết kế | Retro Academic Calculator |
| Phiên bản hosting | REV 1.2 |
| Thư mục bài nộp | NodeJS/Bai04/Bt04 |

## 2. Đường dẫn dự án

- **GitHub:** [Xem mã nguồn dự án](https://github.com/lengockhoi-0601/NodeJS/tree/main/Bai04/Bt04)
- **Hosting:** [https://khoi-calculator.onrender.com/](https://khoi-calculator.onrender.com/)
- **Localhost:** http://localhost:3000

---

## 3. Giới thiệu đề tài

KHOI ELECTRONICS GR-04 là ứng dụng web tính điểm
trung bình và xếp loại học tập được xây dựng bằng
Node.js, ExpressJS và Pug Template Engine.

Ứng dụng cho phép người dùng nhập họ tên sinh viên,
điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.
Dữ liệu được gửi đến máy chủ thông qua phương thức
POST để kiểm tra, tính toán và trả về kết quả học tập.

Giao diện được lấy cảm hứng từ các thiết bị điện tử
và máy tính cổ điển của Nhật Bản trong thập niên 1980.

Thay vì sử dụng giao diện biểu mẫu thông thường,
ứng dụng mô phỏng một chiếc máy tính điện tử với
màn hình LCD 7 đoạn, công tắc nguồn, âm thanh Retro,
nút bấm vật lý và phiếu kết quả học tập.

Thiết kế mang thương hiệu cá nhân KHOI ELECTRONICS
và chữ ký LNK của sinh viên Lê Ngọc Khôi.

---

## 4. Yêu cầu và chức năng

### 4.1. Chức năng chính

- [x] Xây dựng ứng dụng web bằng ExpressJS.
- [x] Sử dụng Pug Template Engine.
- [x] Tạo biểu mẫu nhập họ tên sinh viên.
- [x] Nhập điểm thường xuyên, giữa kỳ và cuối kỳ.
- [x] Gửi dữ liệu bằng phương thức POST.
- [x] Tính điểm trung bình theo trọng số.
- [x] Xếp loại kết quả học tập.
- [x] Kiểm tra dữ liệu đầu vào bằng Middleware.
- [x] Xây dựng Error Handling Middleware.
- [x] Quản lý mã nguồn trên GitHub.
- [x] Triển khai ứng dụng trên hosting miễn phí.
- [x] Thực hiện cập nhật hosting thông qua GitHub.

### 4.2. Chức năng mở rộng

- Giao diện máy tính điện tử phong cách Retro.
- Màn hình LCD hiển thị chữ số 7 đoạn.
- Công tắc POWER bật/tắt nguồn.
- Công tắc SOUND bật/tắt âm thanh.
- Hiệu ứng âm thanh điện tử bằng Web Audio API.
- Hiệu ứng nút bấm vật lý.
- Nút AC xóa dữ liệu và kết quả.
- Nút CALC thực hiện tính điểm.
- Phiếu kết quả học tập dạng hóa đơn.
- Chức năng in phiếu kết quả.
- Lưu tùy chọn âm thanh bằng Local Storage.
- Giao diện Responsive trên thiết bị di động.
- Giao diện báo lỗi đồng nhất với chủ đề Retro.

---

## 5. Công nghệ sử dụng

| Công nghệ | Mục đích sử dụng |
|---|---|
| Node.js | Môi trường thực thi JavaScript |
| ExpressJS | Xây dựng máy chủ và xử lý HTTP |
| Pug | Xây dựng giao diện động |
| HTML5 | Cấu trúc nội dung website |
| CSS3 | Thiết kế giao diện và hiệu ứng |
| JavaScript | Xử lý tương tác người dùng |
| SVG | Mô phỏng màn hình LCD 7 đoạn |
| Web Audio API | Tạo âm thanh điện tử |
| Local Storage | Lưu tùy chọn âm thanh |
| GitHub | Quản lý và lưu trữ mã nguồn |
| Render | Triển khai ứng dụng trên Internet |

---

## 6. Thiết kế giao diện

### 6.1. Ý tưởng thiết kế

Ứng dụng sử dụng phong cách Retro Industrial Design,
mô phỏng một thiết bị điện tử cổ điển với vỏ máy
màu kem, màn hình LCD xanh, tấm pin năng lượng
mặt trời mô phỏng và các nút bấm nổi 3D.

Giao diện hướng đến sự kết hợp giữa công nghệ web
hiện đại và phong cách thiết kế điện tử cổ điển.

### 6.2. Bảng màu chủ đạo

| Màu sắc | Mã HEX | Mục đích |
|---|---|---|
| Ivory | #EEE9DB | Vỏ máy tính |
| Graphite | #343A33 | Khung màn hình |
| LCD Green | #B9C6A0 | Màn hình hiển thị |
| Retro Orange | #E58C45 | Nút tính điểm |
| Warm Sand | #D6D0C1 | Nền website |

### 6.3. Nhận diện thương hiệu

| Thành phần | Nội dung |
|---|---|
| Thương hiệu | KHOI ELECTRONICS |
| Model | GR-04 |
| Chữ ký | LNK |
| Serial Number | BT04-2026 |
| Phiên bản hosting | REV 1.2 |
| Tác giả | Lê Ngọc Khôi |

---

## 7. Công thức tính điểm

Điểm trung bình được tính theo công thức:

**ĐTB = TX × 20% + GK × 30% + CK × 50%**

Trong đó:

| Thành phần | Ký hiệu | Trọng số |
|---|---|---:|
| Điểm thường xuyên | TX | 20% |
| Điểm giữa kỳ | GK | 30% |
| Điểm cuối kỳ | CK | 50% |
| **Tổng cộng** | | **100%** |

Điểm trung bình được làm tròn đến hai chữ số
thập phân trước khi thực hiện xếp loại.

### Quy tắc xếp loại

Ứng dụng sử dụng các mức xếp loại sau:

| Điểm trung bình | Xếp loại |
|---|---|
| Từ 9.0 đến 10 | Xuất sắc |
| Từ 8.0 đến dưới 9.0 | Giỏi |
| Từ 6.5 đến dưới 8.0 | Khá |
| Từ 5.0 đến dưới 6.5 | Trung bình |
| Từ 0 đến dưới 5.0 | Yếu |

---

## 8. Cấu trúc thư mục

```text
NodeJS/
└── Bai04/
    └── Bt04/
        ├── images/
        │   ├── 01-terminal.png
        │   ├── 02-localhost.png
        │   ├── 03-result.png
        │   ├── 04-error.png
        │   ├── 06-deploy.png
        │   ├── 06b-deploy-success.png
        │   ├── 07-update.png
        │   └── 08-hosting.png
        ├── public/
        │   ├── device.js
        │   └── style.css
        ├── views/
        │   ├── error.pug
        │   ├── index.pug
        │   └── layout.pug
        ├── .gitignore
        ├── app.js
        ├── package.json
        ├── package-lock.json
        └── Readme.md
```

### Chức năng của các file

| File | Chức năng |
|---|---|
| app.js | Máy chủ Express, xử lý POST, tính điểm và Middleware |
| layout.pug | Bố cục chung của website |
| index.pug | Giao diện chính và phiếu kết quả |
| error.pug | Giao diện thông báo lỗi |
| style.css | Thiết kế giao diện Retro |
| device.js | Điều khiển LCD, nguồn, âm thanh và in phiếu |
| package.json | Thông tin dự án và thư viện |
| package-lock.json | Quản lý phiên bản thư viện |
| .gitignore | Loại bỏ các file không cần đưa lên GitHub |
| Readme.md | Tài liệu hướng dẫn và minh chứng bài tập |

---

## 9. Quá trình xây dựng ứng dụng

### Bước 1: Khởi tạo dự án Node.js

Mở Terminal tại thư mục Bt04 và thực hiện lệnh:

```bash
npm init -y
```

Lệnh này tạo file package.json để quản lý thông tin
và các thư viện của dự án.

### Bước 2: Cài đặt ExpressJS và Pug

```bash
npm install express pug
```

Trong đó:

- ExpressJS dùng để xây dựng máy chủ web.
- Pug dùng để tạo giao diện HTML động.

### Bước 3: Tạo các thư mục cần thiết

```bash
mkdir views
mkdir public
mkdir images
```

- views: Chứa các file giao diện Pug.
- public: Chứa CSS và JavaScript.
- images: Chứa hình ảnh minh chứng bài tập.

### Bước 4: Cấu hình package.json

Cấu hình scripts để khởi chạy ứng dụng:

```json
"scripts": {
    "start": "node app.js",
    "dev": "node --watch app.js"
}
```

Trong đó:

- npm start: Khởi chạy ứng dụng.
- npm run dev: Khởi chạy ứng dụng ở chế độ phát triển,
  tự động khởi động lại khi mã nguồn thay đổi.

### Bước 5: Xây dựng mã nguồn

Tiến hành tạo và xây dựng các file:

- app.js
- views/layout.pug
- views/index.pug
- views/error.pug
- public/style.css
- public/device.js

Tạo file .gitignore với nội dung:

```text
node_modules/
.env
npm-debug.log*
.DS_Store
```

File .gitignore giúp loại bỏ các thư mục và file
không cần thiết khi đưa mã nguồn lên GitHub.

### Bước 6: Khởi chạy ứng dụng

Thực hiện lệnh:

```bash
npm start
```

Sau khi máy chủ ExpressJS khởi động thành công,
truy cập địa chỉ:

http://localhost:3000

![Khởi chạy ứng dụng bằng Terminal](images/01-terminal.png)

*Hình 1. Khởi động máy chủ ExpressJS thành công.*

### Hướng dẫn chạy lại dự án từ GitHub

```bash
git clone https://github.com/lengockhoi-0601/NodeJS.git
cd NodeJS/Bai04/Bt04
npm install
npm start
```

Sau đó mở trình duyệt và truy cập:

http://localhost:3000

---

## 10. Kết quả chạy trên localhost

### 10.1. Giao diện trang chủ

Truy cập địa chỉ:

http://localhost:3000

Trang chủ hiển thị giao diện máy tính điện tử GR-04,
bao gồm màn hình LCD, công tắc nguồn, công tắc âm thanh,
biểu mẫu nhập điểm và các nút chức năng.

![Giao diện trang chủ](images/02-localhost.png)

*Hình 2. Giao diện ứng dụng trên localhost.*

### 10.2. Kiểm thử chức năng tính điểm

Nhập dữ liệu kiểm thử:

| Thông tin | Giá trị |
|---|---|
| Họ và tên | Lê Ngọc Khôi |
| Điểm thường xuyên | 8 |
| Điểm giữa kỳ | 7 |
| Điểm cuối kỳ | 9 |

Nhấn nút CALC để gửi dữ liệu đến máy chủ.

Máy chủ tiếp nhận dữ liệu thông qua phương thức POST,
kiểm tra dữ liệu và thực hiện tính toán.

### Kết quả tính toán

```text
Điểm thường xuyên: 8 × 20% = 1.60
Điểm giữa kỳ:      7 × 30% = 2.10
Điểm cuối kỳ:      9 × 50% = 4.50

Điểm trung bình = 1.60 + 2.10 + 4.50
                = 8.20

Xếp loại: Giỏi
```

| Kết quả | Giá trị |
|---|---|
| Điểm trung bình | 8.20 |
| Xếp loại | Giỏi |

![Kết quả tính điểm](images/03-result.png)

*Hình 3. Kết quả tính điểm và phiếu kết quả học tập.*

---

## 11. Xử lý dữ liệu và Middleware

### 11.1. Phương thức GET

Route GET được sử dụng để hiển thị trang chủ:

```javascript
app.get('/', (req, res) => {
    res.render('index', {
        form: {},
        result: null
    });
});
```

### 11.2. Phương thức POST

Route POST /tinh-diem được sử dụng để tiếp nhận
họ tên và các điểm thành phần từ biểu mẫu.

Các trường dữ liệu được gửi đến máy chủ:

| Tên trường | Nội dung |
|---|---|
| hoTen | Họ và tên sinh viên |
| diemTX | Điểm thường xuyên |
| diemGK | Điểm giữa kỳ |
| diemCK | Điểm cuối kỳ |

Dữ liệu được kiểm tra bằng validateInput Middleware
trước khi thực hiện tính điểm và xếp loại.

### 11.3. Quy trình xử lý

```mermaid
flowchart TD
    A[Người dùng nhập thông tin] --> B[Nhấn nút CALC]
    B --> C[POST /tinh-diem]
    C --> D{Kiểm tra dữ liệu}
    D -->|Hợp lệ| E[Tính điểm trung bình]
    D -->|Không hợp lệ| F[Error Handling Middleware]
    E --> G[Xếp loại học tập]
    G --> H[Hiển thị kết quả bằng Pug]
    F --> I[Hiển thị trang báo lỗi]
```

### 11.4. Kiểm tra dữ liệu đầu vào

Các điều kiện kiểm tra bao gồm:

- Họ tên không được để trống.
- Họ tên không vượt quá 100 ký tự.
- Các trường điểm phải được nhập đầy đủ.
- Điểm phải là dữ liệu số hợp lệ.
- Điểm phải nằm trong khoảng từ 0 đến 10.
- Điểm có tối đa hai chữ số thập phân.

Nếu dữ liệu không hợp lệ, Middleware chuyển lỗi
đến Error Handling Middleware để xử lý.

### 11.5. Error Handling Middleware

Ứng dụng xây dựng Middleware xử lý các lỗi HTTP
và trả về giao diện thông báo lỗi tương ứng.

| Mã lỗi | Ý nghĩa |
|---|---|
| ERR 400 | Dữ liệu đầu vào không hợp lệ |
| ERR 404 | Không tìm thấy trang yêu cầu |
| ERR 500 | Lỗi hệ thống hoặc máy chủ |

### 11.6. Kiểm thử lỗi 404

Truy cập đường dẫn không tồn tại:

http://localhost:3000/test-error

Ứng dụng hiển thị thông báo ERR 404 thay vì trang
báo lỗi mặc định của ExpressJS.

Giao diện báo lỗi được thiết kế đồng nhất với
phong cách Retro của ứng dụng GR-04.

![Giao diện xử lý lỗi 404](images/04-error.png)

*Hình 4. Kiểm thử Error Handling Middleware.*

---

## 12. Triển khai ứng dụng lên hosting

### 12.1. Đưa mã nguồn lên GitHub

Mã nguồn được lưu trữ trên repository:

https://github.com/lengockhoi-0601/NodeJS

Cấu trúc thư mục bài tập:

```text
NodeJS/Bai04/Bt04
```

Thư mục node_modules không được đưa lên GitHub
nhằm giảm dung lượng mã nguồn.

Các thư viện cần thiết sẽ được Render tự động
cài đặt trong quá trình triển khai.

### 12.2. Tạo Web Service trên Render

Truy cập:

https://render.com/

Thực hiện các bước:

1. Đăng nhập Render bằng tài khoản GitHub.
2. Chọn New Web Service.
3. Kết nối repository NodeJS.
4. Thiết lập thông tin triển khai.
5. Chọn gói hosting miễn phí.
6. Nhấn Deploy Web Service.

### 12.3. Thông tin cấu hình Render

| Thông số | Giá trị |
|---|---|
| Service Name | khoi-calculator |
| Repository | lengockhoi-0601/NodeJS |
| Language | Node |
| Branch | main |
| Region | Oregon (US West) |
| Root Directory | Bai04/Bt04 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |
| Chi phí | 0 USD/tháng |

![Cấu hình triển khai Render](images/06-deploy.png)

*Hình 5. Cấu hình Web Service trước khi triển khai.*

### 12.4. Triển khai thành công

Sau khi nhấn Deploy Web Service, Render tiến hành:

- Lấy mã nguồn từ GitHub.
- Cài đặt các thư viện cần thiết.
- Thực hiện lệnh npm start.
- Khởi động máy chủ ExpressJS.
- Cung cấp đường dẫn truy cập công khai.

Ứng dụng được triển khai thành công với trạng thái Live.

![Deploy thành công](images/06b-deploy-success.png)

*Hình 6. Kết quả triển khai ứng dụng trên Render.*

---

## 13. Cập nhật hosting thông qua GitHub

Để thực hiện yêu cầu cập nhật ứng dụng trên hosting
ít nhất một lần thông qua GitHub, dự án đã tiến hành
hai lần cập nhật phiên bản.

### 13.1. Lần cập nhật thứ nhất

Mở file:

```text
Bai04/Bt04/views/layout.pug
```

Chỉnh sửa thông tin phiên bản:

```text
REV 1.0 → REV 1.1
```

Sau khi commit vào nhánh main, Render tự động
phát hiện thay đổi và triển khai phiên bản mới.

- Phiên bản: REV 1.1.
- Commit: ead0c1f.
- Hình thức: Auto-Deploy.
- Thời gian triển khai: 23,1 giây.
- Trạng thái: Thành công.

### 13.2. Lần cập nhật thứ hai

Tiếp tục chỉnh sửa file layout.pug:

```text
REV 1.1 → REV 1.2
```

Nội dung Commit message:

```text
Update GR-04 to revision 1.2
```

Nội dung Extended description:

```text
Update the GR-04 calculator version from REV 1.1
to REV 1.2 and redeploy the application on Render.
```

Commit được thực hiện trực tiếp vào nhánh main.

Render tự động phát hiện thay đổi từ GitHub
và tiến hành Auto-Deploy.

- Phiên bản: REV 1.2.
- Commit: fdfa7fb.
- Hình thức: Auto-Deploy.
- Thời gian triển khai: 28,2 giây.
- Trạng thái: Thành công.

### 13.3. Quy trình cập nhật tự động

```mermaid
flowchart LR
    A[Chỉnh sửa mã nguồn] --> B[Commit trên GitHub]
    B --> C[Render Auto-Deploy]
    C --> D[Build và khởi động]
    D --> E[Phiên bản mới Live]
```

### 13.4. Lịch sử triển khai

| Phiên bản | Commit | Hình thức | Thời gian | Trạng thái |
|---|---|---|---|---|
| REV 1.0 | d058e3b | First Deploy | 28 giây | Thành công |
| REV 1.1 | ead0c1f | Auto-Deploy | 23,1 giây | Thành công |
| REV 1.2 | fdfa7fb | Auto-Deploy | 28,2 giây | Thành công |

![Lịch sử cập nhật hosting](images/07-update.png)

*Hình 7. Minh chứng hai lần cập nhật hosting thông qua GitHub.*

Kết quả cho thấy ứng dụng đã thực hiện thành công
hai lần cập nhật tự động thông qua GitHub,
đáp ứng yêu cầu cập nhật hosting của bài tập.

---

## 14. Kết quả chạy trên hosting

Ứng dụng được triển khai tại địa chỉ:

### https://khoi-calculator.onrender.com/

Website có thể được truy cập trực tiếp thông qua
Internet mà không cần khởi động máy chủ localhost.

Các chức năng nhập thông tin, tính điểm trung bình
và xếp loại học tập được kiểm tra trên hosting Render.

![Kết quả chạy trên hosting](images/08-hosting.png)

*Hình 8. Giao diện và kết quả tính điểm trên hosting.*

> **Lưu ý:** Do sử dụng gói hosting miễn phí của Render,
> ứng dụng có thể chuyển sang trạng thái nghỉ khi
> không có lượt truy cập. Lần truy cập tiếp theo
> có thể cần thêm thời gian để máy chủ khởi động.

---

## 15. Tổng kết

Thông qua bài tập này, sinh viên đã xây dựng ứng dụng
web tính điểm trung bình và xếp loại học tập bằng
Node.js, ExpressJS và Pug Template Engine.

Các nội dung đã thực hiện:

- Xây dựng máy chủ ExpressJS.
- Sử dụng Pug để tạo giao diện động.
- Xử lý yêu cầu GET và POST.
- Tính điểm trung bình theo trọng số.
- Xếp loại kết quả học tập.
- Kiểm tra dữ liệu đầu vào.
- Xây dựng Middleware xử lý lỗi.
- Thiết kế giao diện mang dấu ấn cá nhân.
- Quản lý mã nguồn trên GitHub.
- Triển khai ứng dụng trên hosting miễn phí Render.
- Thực hiện hai lần cập nhật hosting qua GitHub.

Ứng dụng đáp ứng các chức năng chính của bài tập,
đồng thời được mở rộng về thiết kế giao diện,
trải nghiệm người dùng và các hiệu ứng tương tác
theo phong cách máy tính điện tử cổ điển.

---

<div align="center">

# KHOI ELECTRONICS

**GR–04 · RETRO ACADEMIC CALCULATOR**

**MODEL GR–04 | REV 1.2**

ENGINEERED BY LÊ NGỌC KHÔI

STUDENT ID: CDCNTT18B16

EXPRESS SYSTEM · PUG TECHNOLOGY

**LNK**

SERIAL NO. BT04–2026

---

**[GITHUB](https://github.com/lengockhoi-0601/NodeJS/tree/main/Bai04/Bt04) | [LIVE WEBSITE](https://khoi-calculator.onrender.com/)**

</div>

const express = require('express');
const path = require('path');

const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Template Engine EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware ghi nhật ký
app.use(logger);

// Middleware xử lý dữ liệu
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cấu hình thư mục chứa CSS và tài nguyên tĩnh
app.use(express.static(path.join(__dirname, 'public')));

// Chuyển hướng trang chủ
app.get('/', (req, res) => {
    res.redirect('/books');
});

// Đăng ký Routes quản lý sách
app.use('/books', bookRoutes);

// Xử lý đường dẫn không tồn tại
app.use((req, res, next) => {
    const error = new Error('Trang bạn yêu cầu không tồn tại.');
    error.status = 404;
    next(error);
});

// Middleware xử lý lỗi
app.use(errorHandler);

// Khởi động server
app.listen(PORT, '0.0.0.0', () => {
    console.log('========================================');
    console.log('       OCEAN LIBRARY - BY KHOI');
    console.log('========================================');
    console.log('Sinh vien: Le Ngoc Khoi');
    console.log('MSSV: CDCNTT18B16');
    console.log(`Server: http://localhost:${PORT}`);
    console.log('Trang thai: Dang hoat dong');
    console.log('========================================');
});

const express = require('express');
const app = express();

// Cấu hình Pug làm template engine
app.set('view engine', 'pug');

// Route trang chủ
app.get('/', (req, res) => {
    res.render('index', {
        name: 'Lê Ngọc Khôi',
        studentId: 'CDCNTT18B16'
    });
});

// Khởi động server
app.listen(3000, () => {
    console.log('Server đang chạy tại http://localhost:3000');
});

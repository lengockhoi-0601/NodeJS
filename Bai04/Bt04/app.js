
// ==========================================
// KHOI ELECTRONICS — GR-04
// Developed by: Le Ngoc Khoi
// ==========================================

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// 2. Cấu hình Middleware
app.use(express.urlencoded({
    extended: false,
    limit: '10kb'
}));

app.use(express.static(
    path.join(__dirname, 'public')
));

const fields = ['diemTX', 'diemGK', 'diemCK'];

// 3. Middleware kiểm tra dữ liệu
function validateInput(req, res, next) {
    const body = req.body || {};

    if (
        typeof body.hoTen !== 'string' ||
        !body.hoTen.trim() ||
        body.hoTen.trim().length > 100
    ) {
        const error = new Error(
            'Họ tên phải có từ 1 đến 100 ký tự.'
        );

        error.status = 400;
        return next(error);
    }

    const invalid = fields.some(key =>
        typeof body[key] !== 'string' ||
        !/^\d{1,2}(\.\d{1,2})?$/.test(body[key].trim()) ||
        Number(body[key]) > 10
    );

    if (invalid) {
        const error = new Error(
            'Điểm phải từ 0 đến 10 và tối đa hai chữ số thập phân.'
        );

        error.status = 400;
        return next(error);
    }

    next();
}

// 4. Hàm xếp loại học tập
function xepLoai(diem) {
    if (diem >= 9) return 'Xuất sắc';
    if (diem >= 8) return 'Giỏi';
    if (diem >= 6.5) return 'Khá';
    if (diem >= 5) return 'Trung bình';

    return 'Yếu';
}

// 5. Hàm tính điểm trung bình
function calculate(scores) {
    const weights = [0.2, 0.3, 0.5];

    const parts = scores.map(
        (score, index) => score * weights[index]
    );

    const score = Math.round(
        scores.reduce(
            (sum, value, index) =>
                sum + Math.round(value * 100) * [2, 3, 5][index],
            0
        ) / 10
    ) / 100;

    return {
        parts,
        score,
        rank: xepLoai(score)
    };
}

// 6. GET - Hiển thị trang chủ
app.get('/', (req, res) => {
    res.render('index', {
        form: {},
        result: null
    });
});

// 7. POST - Tiếp nhận và tính điểm
app.post('/tinh-diem', validateInput, (req, res) => {
    const scores = fields.map(
        key => Number(req.body[key])
    );

    const result = calculate(scores);

    res.render('index', {
        form: req.body,
        result: {
            name: req.body.hoTen.trim(),
            ...result
        }
    });
});

// 8. Middleware xử lý lỗi 404
app.use((req, res, next) => {
    const error = new Error(
        'Không tìm thấy trang yêu cầu.'
    );

    error.status = 404;
    next(error);
});

// 9. Middleware xử lý lỗi chung
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const status =
        err.status >= 400 && err.status < 600
            ? err.status
            : 500;

    if (status >= 500) {
        console.error(err);
    }

    res.status(status).render('error', {
        status,
        message: status >= 500
            ? 'Lỗi hệ thống. Vui lòng thử lại.'
            : err.message
    });
});

// 10. Khởi động máy chủ
app.listen(PORT, '0.0.0.0', () => {
    console.log('====================================');
    console.log(' KHOI ELECTRONICS - GR-04');
    console.log(' SYSTEM STATUS: ONLINE');
    console.log(` http://localhost:${PORT}`);
    console.log('====================================');
});

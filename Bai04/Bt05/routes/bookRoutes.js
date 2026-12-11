const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');

// Danh sách và tìm kiếm sách
router.get('/', bookController.index);

// Thêm sách
router.get('/add', bookController.showAdd);
router.post('/add', bookController.add);

// Sửa sách
router.get('/edit/:id', bookController.showEdit);
router.post('/edit/:id', bookController.update);

// Xóa sách
router.post('/delete/:id', bookController.remove);

// Xem chi tiết sách
router.get('/:id', bookController.detail);

module.exports = router;
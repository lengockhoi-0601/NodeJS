
const Book = require('../models/bookModel');

// Chuẩn hóa dữ liệu từ biểu mẫu
function getBookData(body) {
    return {
        id: String(body.id ?? '').trim().toUpperCase(),
        title: String(body.title ?? '').trim(),
        author: String(body.author ?? '').trim(),
        category: String(body.category ?? '').trim(),
        year: String(body.year ?? '').trim(),
        quantity: String(body.quantity ?? '').trim()
    };
}

// Kiểm tra tính hợp lệ của dữ liệu
function validateBook(book, oldId = null) {
    const errors = [];

    if (!book.id) {
        errors.push('Mã sách không được để trống.');
    } else if (!/^[A-Z0-9-]+$/.test(book.id)) {
        errors.push('Mã sách chỉ chứa chữ, số và dấu gạch ngang.');
    }

    if (!book.title) {
        errors.push('Tên sách không được để trống.');
    }

    if (!book.author) {
        errors.push('Tác giả không được để trống.');
    }

    if (!book.category) {
        errors.push('Thể loại không được để trống.');
    }

    const year = Number(book.year);
    const quantity = Number(book.quantity);
    const currentYear = new Date().getFullYear();

    if (
        !book.year ||
        !Number.isInteger(year) ||
        year < 1 ||
        year > currentYear
    ) {
        errors.push('Năm xuất bản không hợp lệ.');
    }

    if (
        !book.quantity ||
        !Number.isSafeInteger(quantity) ||
        quantity < 0
    ) {
        errors.push('Số lượng phải là số nguyên không âm.');
    }

    const existingBook = Book.getById(book.id);

    if (existingBook && book.id !== oldId) {
        errors.push('Mã sách đã tồn tại.');
    }

    return errors;
}

// Tạo lỗi khi không tìm thấy sách
function notFound() {
    const error = new Error('Không tìm thấy sách.');
    error.status = 404;
    return error;
}

// Hiển thị danh sách và tìm kiếm
exports.index = (req, res) => {
    const keyword = String(req.query.keyword ?? '').trim();

    const allBooks = Book.getAll();

    const books = keyword
        ? Book.search(keyword)
        : allBooks;

    // Sắp xếp sách theo mã tăng dần
    books.sort((a, b) =>
        a.id.localeCompare(b.id, undefined, {
            numeric: true,
            sensitivity: 'base'
        })
    );

    // Thống kê toàn bộ thư viện
    const stats = {
        totalBooks: allBooks.length,
        totalCategories: new Set(
            allBooks.map(book => book.category)
        ).size,
        totalQuantity: allBooks.reduce(
            (sum, book) => sum + book.quantity, 0
        )
    };

    res.render('index', {
        books,
        keyword,
        stats,
        message: req.query.message || ''
    });
};

// Xem chi tiết sách
exports.detail = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        return next(notFound());
    }

    res.render('detail', { book });
};

// Hiển thị biểu mẫu thêm sách
exports.showAdd = (req, res) => {
    res.render('add', {
        book: {},
        errors: []
    });
};

// Xử lý thêm sách
exports.add = (req, res) => {
    const book = getBookData(req.body);
    const errors = validateBook(book);

    if (errors.length > 0) {
        return res.status(400).render('add', {
            book,
            errors
        });
    }

    book.year = Number(book.year);
    book.quantity = Number(book.quantity);

    Book.add(book);

    res.redirect('/books?message=added');
};

// Hiển thị biểu mẫu sửa sách
exports.showEdit = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        return next(notFound());
    }

    res.render('edit', {
        book,
        oldId: book.id,
        errors: []
    });
};

// Xử lý cập nhật sách
exports.update = (req, res, next) => {
    const oldId = req.params.id;

    if (!Book.getById(oldId)) {
        return next(notFound());
    }

    const book = getBookData(req.body);
    const errors = validateBook(book, oldId);

    if (errors.length > 0) {
        return res.status(400).render('edit', {
            book,
            oldId,
            errors
        });
    }

    book.year = Number(book.year);
    book.quantity = Number(book.quantity);

    Book.update(oldId, book);

    res.redirect('/books?message=updated');
};

// Xử lý xóa sách
exports.remove = (req, res, next) => {
    const success = Book.remove(req.params.id);

    if (!success) {
        return next(notFound());
    }

    res.redirect('/books?message=deleted');
};

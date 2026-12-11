const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/books.json');

// Đọc dữ liệu sách
function getAll() {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
}

// Lưu dữ liệu sách
function saveAll(books) {
    fs.writeFileSync(
        filePath,
        JSON.stringify(books, null, 4),
        'utf8'
    );
}

// Tìm sách theo mã
function getById(id) {
    return getAll().find(book => book.id === id);
}

// Thêm sách
function add(book) {
    const books = getAll();
    books.push(book);
    saveAll(books);
}

// Cập nhật sách
function update(id, newBook) {
    const books = getAll();
    const index = books.findIndex(book => book.id === id);

    if (index === -1) return false;

    books[index] = newBook;
    saveAll(books);
    return true;
}

// Xóa sách
function remove(id) {
    const books = getAll();
    const newBooks = books.filter(book => book.id !== id);

    if (books.length === newBooks.length) return false;

    saveAll(newBooks);
    return true;
}

// Chuẩn hóa tiếng Việt khi tìm kiếm
function normalize(text) {
    return String(text)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .trim();
}

// Tìm kiếm sách
function search(keyword) {
    const query = normalize(keyword);

    return getAll().filter(book =>
        normalize(book.id).includes(query) ||
        normalize(book.title).includes(query) ||
        normalize(book.author).includes(query) ||
        normalize(book.category).includes(query)
    );
}

module.exports = {
    getAll,
    getById,
    add,
    update,
    remove,
    search
};
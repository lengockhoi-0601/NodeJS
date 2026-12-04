const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Phục vụ các tài nguyên tĩnh trong thư mục public (CSS, hình ảnh, ...)
app.use(express.static(path.join(__dirname, 'public')));

const pages = {
  '/': 'index.html',
  '/about': 'about.html',
  '/skills': 'skills.html',
  '/projects': 'projects.html',
  '/contact': 'contact.html'
};

Object.entries(pages).forEach(([route, file]) => {
  app.get(route, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', file));
  });
});

// Trang 404 phải đặt sau các route hợp lệ.
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(PORT, () => {
  console.log(`✨ Khoi Portfolio đang chạy tại http://localhost:${PORT}`);
});


const express = require('express');
const app = express();

const studentName = 'Lê Ngọc Khôi';
const studentId = 'CDCNTT18B16';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function renderPage(title, heading, description, active = '', extra = '') {
  const links = [
    { url: '/', label: 'Trang chủ', key: 'home' },
    { url: '/about', label: 'Giới thiệu', key: 'about' },
    {
      url: `/users?name=${encodeURIComponent(studentName)}`,
      label: 'Người dùng',
      key: 'users'
    }
  ];

  return `
  <!DOCTYPE html>
  <html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Express Routing</title>

    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        min-height: 100vh;
        font-family: Arial, sans-serif;
        color: #f1f5f9;
        background:
          radial-gradient(circle at 15% 20%, #123b68 0, transparent 35%),
          radial-gradient(circle at 85% 80%, #123c65 0, transparent 35%),
          #071426;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 25px;
      }

      .container {
        width: 100%;
        max-width: 850px;
        position: relative;
      }

      .card {
        position: relative;
        overflow: hidden;
        padding: 55px 40px;
        text-align: center;
        border: 1px solid rgba(96, 165, 250, 0.25);
        border-radius: 25px;
        background: rgba(15, 35, 60, 0.78);
        box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
        backdrop-filter: blur(15px);
      }

      .tag {
        display: inline-block;
        padding: 9px 17px;
        border: 1px solid rgba(96, 165, 250, 0.35);
        border-radius: 30px;
        color: #7dd3fc;
        background: rgba(30, 64, 110, 0.3);
        font-size: 12px;
        font-weight: bold;
        letter-spacing: 2px;
        margin-bottom: 25px;
      }

      h1 {
        font-size: clamp(35px, 7vw, 58px);
        margin-bottom: 18px;
        letter-spacing: -2px;
      }

      .gradient {
        background: linear-gradient(90deg, #60a5fa, #22d3ee);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      .description {
        color: #b7c9dc;
        font-size: 16px;
        line-height: 1.8;
        max-width: 580px;
        margin: 0 auto;
      }

      .content {
        margin: 30px auto 0;
        padding: 22px;
        max-width: 600px;
        border-radius: 16px;
        background: rgba(30, 64, 110, 0.25);
        border: 1px solid rgba(96, 165, 250, 0.15);
        color: #dbeafe;
        line-height: 1.8;
      }

      nav {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 35px;
      }

      nav a {
        text-decoration: none;
        color: #bfdbfe;
        padding: 12px 20px;
        border-radius: 10px;
        border: 1px solid rgba(96, 165, 250, 0.25);
        background: rgba(30, 64, 110, 0.25);
        transition: 0.25s;
        font-size: 14px;
      }

      nav a:hover, nav a.active {
        color: white;
        background: #2563eb;
        border-color: #60a5fa;
        transform: translateY(-3px);
      }

      .student {
        margin-top: 40px;
        padding-top: 22px;
        border-top: 1px solid rgba(148, 163, 184, 0.2);
      }

      .student-name {
        color: #60a5fa;
        font-weight: bold;
        letter-spacing: 2px;
        margin-bottom: 8px;
      }

      .student-id {
        color: #94a3b8;
        font-size: 13px;
      }

      @media (max-width: 550px) {
        .card {
          padding: 40px 20px;
        }

        nav a {
          padding: 10px 13px;
        }
      }
    </style>
  </head>

  <body>
    <div class="container">
      <main class="card">
        <div class="tag">EXPRESS FRAMEWORK · ROUTING</div>

        <h1>${heading}</h1>

        <p class="description">${description}</p>

        ${extra ? `<div class="content">${extra}</div>` : ''}

        <nav>
          ${links.map(link => `
            <a href="${link.url}"
               class="${active === link.key ? 'active' : ''}">
              ${link.label}
            </a>
          `).join('')}
        </nav>

        <footer class="student">
          <div class="student-name">${studentName.toUpperCase()}</div>
          <div class="student-id">MSSV: ${studentId}</div>
        </footer>
      </main>
    </div>
  </body>
  </html>
  `;
}

// ROUTE 1: Trang chủ
app.get('/', (req, res) => {
  res.send(renderPage(
    'Trang chủ',
    'Trang chủ',
    'Chào mừng bạn đến với ứng dụng Express của chúng tôi!',
    'home',
    'Đây là trang chủ của ứng dụng. Hãy sử dụng thanh điều hướng bên dưới để khám phá các chức năng.'
  ));
});

// ROUTE 2: Trang giới thiệu
app.get('/about', (req, res) => {
  res.send(renderPage(
    'Giới thiệu',
    'Giới thiệu',
    'Tìm hiểu về Express Routing và cách hoạt động của hệ thống định tuyến.',
    'about',
    'Express Routing cho phép ứng dụng xác định đường dẫn URL và xử lý các yêu cầu HTTP tương ứng. Mỗi route có thể trả về một nội dung khác nhau.'
  ));
});

// ROUTE 3: Trang người dùng
app.get('/users', (req, res) => {
  const name = escapeHtml(req.query.name || 'bạn');

  res.send(renderPage(
    'Người dùng',
    `Xin chào, ${name}!`,
    'Chào mừng bạn đến với trang thông tin người dùng.',
    'users',
    'Trang này minh họa cách sử dụng Query Parameters để truyền dữ liệu qua URL.'
  ));
});

// ROUTE 4: Không tìm thấy trang
app.use((req, res) => {
  res.status(404).send(renderPage(
    '404 - Not Found',
    '404',
    'Rất tiếc! Trang bạn đang tìm kiếm không tồn tại.',
    '',
    'Vui lòng kiểm tra lại đường dẫn hoặc quay về trang chủ.'
  ));
});

// Khởi động server
app.listen(3000, () => {
  console.log('Server đang chạy tại http://localhost:3000');
});

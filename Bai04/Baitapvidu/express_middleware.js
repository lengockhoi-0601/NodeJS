
const express = require('express');
const app = express();

// MIDDLEWARE: Ghi nhật ký mỗi yêu cầu
app.use((req, res, next) => {
    console.log(`Yêu cầu đến địa chỉ: ${req.url}`);
    next();
});

// ROUTE: Trang chủ
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Express Middleware</title>

        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 20px;
                font-family: Arial, sans-serif;
                color: #f1f5f9;
                background:
                    radial-gradient(circle at 15% 20%, #123b68, transparent 35%),
                    radial-gradient(circle at 85% 80%, #123c65, transparent 35%),
                    #071426;
            }

            .card {
                width: 100%;
                max-width: 800px;
                padding: 55px 35px;
                text-align: center;
                border: 1px solid rgba(96, 165, 250, 0.3);
                border-radius: 25px;
                background: rgba(15, 35, 60, 0.82);
                box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
                backdrop-filter: blur(15px);
            }

            .tag {
                display: inline-block;
                padding: 9px 18px;
                margin-bottom: 25px;
                border: 1px solid rgba(96, 165, 250, 0.35);
                border-radius: 30px;
                color: #7dd3fc;
                font-size: 12px;
                font-weight: bold;
                letter-spacing: 2px;
            }

            h1 {
                font-size: clamp(30px, 6vw, 48px);
                margin-bottom: 22px;
            }

            .gradient {
                background: linear-gradient(90deg, #60a5fa, #22d3ee);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .message {
                margin: 25px auto;
                padding: 25px;
                max-width: 600px;
                border: 1px solid rgba(96, 165, 250, 0.2);
                border-radius: 15px;
                background: rgba(30, 64, 110, 0.25);
                color: #dbeafe;
                font-size: 17px;
                line-height: 1.8;
            }

            .description {
                color: #94a3b8;
                line-height: 1.8;
                font-size: 14px;
            }

            .student {
                margin-top: 35px;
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
        </style>
    </head>

    <body>
        <main class="card">
            <div class="tag">EXPRESS FRAMEWORK · MIDDLEWARE</div>

            <h1>Express <span class="gradient">Middleware</span></h1>

            <div class="message">
                Chào mừng đến với ứng dụng Express!
            </div>

            <p class="description">
                Middleware đang hoạt động và ghi lại các yêu cầu
                được gửi đến máy chủ Express.
            </p>

            <footer class="student">
                <div class="student-name">LÊ NGỌC KHÔI</div>
                <div class="student-id">MSSV: CDCNTT18B16</div>
            </footer>
        </main>
    </body>
    </html>
    `);
});

// Khởi động server
app.listen(3000, () => {
    console.log('Server đang chạy tại http://localhost:3000');
});

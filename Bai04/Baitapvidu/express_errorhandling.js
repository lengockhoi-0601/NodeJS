
const express = require('express');
const bodyParser = require('body-parser');

const app = express();

// Middleware đọc dữ liệu từ form
app.use(bodyParser.urlencoded({ extended: true }));

// Trang nhập dữ liệu
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Express Error Handling</title>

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
                max-width: 650px;
                padding: 45px 35px;
                text-align: center;
                border: 1px solid rgba(96, 165, 250, 0.3);
                border-radius: 25px;
                background: rgba(15, 35, 60, 0.85);
                box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
            }

            .tag {
                color: #7dd3fc;
                font-size: 12px;
                font-weight: bold;
                letter-spacing: 3px;
                margin-bottom: 22px;
            }

            h1 {
                font-size: clamp(30px, 6vw, 43px);
                margin-bottom: 15px;
            }

            .gradient {
                background: linear-gradient(90deg, #60a5fa, #22d3ee);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .description {
                color: #94a3b8;
                line-height: 1.7;
                margin-bottom: 30px;
            }

            .form-group {
                text-align: left;
                margin-bottom: 20px;
            }

            label {
                display: block;
                color: #bfdbfe;
                margin-bottom: 9px;
                font-size: 14px;
            }

            input {
                width: 100%;
                padding: 15px;
                border: 1px solid rgba(96, 165, 250, 0.3);
                border-radius: 10px;
                outline: none;
                background: rgba(7, 20, 38, 0.8);
                color: white;
                font-size: 16px;
            }

            input:focus {
                border-color: #38bdf8;
                box-shadow: 0 0 12px rgba(56, 189, 248, 0.2);
            }

            button {
                width: 100%;
                padding: 15px;
                margin-top: 8px;
                border: none;
                border-radius: 10px;
                background: linear-gradient(90deg, #2563eb, #0891b2);
                color: white;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
                transition: 0.25s;
            }

            button:hover {
                transform: translateY(-3px);
                box-shadow: 0 8px 25px rgba(37, 99, 235, 0.3);
            }

            .student {
                margin-top: 32px;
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
            <div class="tag">EXPRESS FRAMEWORK · ERROR HANDLING</div>

            <h1>Division <span class="gradient">Calculator</span></h1>

            <p class="description">
                Nhập hai số để thực hiện phép chia.
                Hệ thống sẽ kiểm tra dữ liệu và xử lý các lỗi phát sinh.
            </p>

            <form action="/divide" method="POST">
                <div class="form-group">
                    <label for="num1">Số thứ nhất</label>
                    <input type="number" step="any" id="num1"
                        name="num1" placeholder="Nhập số thứ nhất" required>
                </div>

                <div class="form-group">
                    <label for="num2">Số thứ hai</label>
                    <input type="number" step="any" id="num2"
                        name="num2" placeholder="Nhập số thứ hai" required>
                </div>

                <button type="submit">THỰC HIỆN PHÉP CHIA</button>
            </form>

            <footer class="student">
                <div class="student-name">LÊ NGỌC KHÔI</div>
                <div class="student-id">MSSV: CDCNTT18B16</div>
            </footer>
        </main>
    </body>
    </html>
    `);
});


app.post('/divide', (req, res) => {
    const num1 = parseFloat(req.body.num1);
    const num2 = parseFloat(req.body.num2);

    const isValid =
        Number.isFinite(num1) &&
        Number.isFinite(num2) &&
        num2 !== 0;

    const result = isValid ? num1 / num2 : null;

    const title = isValid ? 'Calculation Successful' : 'Calculation Error';
    const message = isValid
        ? 'Phép chia đã được thực hiện thành công!'
        : 'Dữ liệu không hợp lệ hoặc không thể chia cho 0.';

    const resultContent = isValid
        ? `<div class="result-number">${result}</div>`
        : `<div class="error-message">INVALID INPUT</div>`;

    res.status(isValid ? 200 : 400).send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>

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
                max-width: 650px;
                padding: 50px 35px;
                text-align: center;
                border: 1px solid rgba(96, 165, 250, 0.3);
                border-radius: 25px;
                background: rgba(15, 35, 60, 0.88);
                box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
            }

            .tag {
                color: #7dd3fc;
                font-size: 12px;
                font-weight: bold;
                letter-spacing: 3px;
                margin-bottom: 25px;
            }

            h1 {
                font-size: clamp(28px, 6vw, 42px);
                margin-bottom: 18px;
            }

            .gradient {
                background: linear-gradient(90deg, #60a5fa, #22d3ee);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .description {
                color: #94a3b8;
                line-height: 1.7;
            }

            .result-box {
                margin: 30px auto;
                padding: 30px 20px;
                border: 1px solid rgba(96, 165, 250, 0.25);
                border-radius: 18px;
                background: rgba(30, 64, 110, 0.3);
            }

            .result-label {
                color: #94a3b8;
                font-size: 13px;
                letter-spacing: 2px;
                margin-bottom: 15px;
            }

            .result-number {
                color: #22d3ee;
                font-size: clamp(38px, 8vw, 60px);
                font-weight: bold;
                overflow-wrap: anywhere;
                text-shadow: 0 0 25px rgba(34, 211, 238, 0.3);
            }

            .error-message {
                color: #f87171;
                font-size: 27px;
                font-weight: bold;
            }

            .calculation {
                color: #bfdbfe;
                margin-top: 18px;
                font-size: 16px;
            }

            .back-button {
                display: inline-block;
                margin-top: 10px;
                padding: 14px 28px;
                border-radius: 10px;
                background: linear-gradient(90deg, #2563eb, #0891b2);
                color: white;
                text-decoration: none;
                font-weight: bold;
                transition: 0.25s;
            }

            .back-button:hover {
                transform: translateY(-3px);
                box-shadow: 0 8px 25px rgba(37, 99, 235, 0.3);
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
            <div class="tag">EXPRESS FRAMEWORK · ERROR HANDLING</div>

            <h1>
                <span class="gradient">${title}</span>
            </h1>

            <p class="description">${message}</p>

            <div class="result-box">
                <div class="result-label">
                    ${isValid ? 'DIVISION RESULT' : 'ERROR STATUS'}
                </div>

                ${resultContent}

                ${isValid
                    ? `<div class="calculation">${num1} ÷ ${num2} = ${result}</div>`
                    : ''}
            </div>

            <a class="back-button" href="/">
                QUAY LẠI MÁY TÍNH
            </a>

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

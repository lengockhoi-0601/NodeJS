
const express = require('express');
const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hello Express</title>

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
                overflow: hidden;
                font-family: 'Segoe UI', sans-serif;
                background: #071426;
                padding: 20px;
            }

            .background {
                position: fixed;
                inset: 0;
                background:
                    radial-gradient(
                        ellipse at 20% 20%,
                        rgba(0, 119, 255, 0.25),
                        transparent 45%
                    ),
                    radial-gradient(
                        ellipse at 80% 80%,
                        rgba(0, 210, 255, 0.16),
                        transparent 45%
                    ),
                    #071426;
            }

            .glow {
                position: absolute;
                width: 450px;
                height: 450px;
                border-radius: 50%;
                background: #087cff;
                filter: blur(150px);
                opacity: 0.2;
                animation: move 8s ease-in-out infinite alternate;
            }

            @keyframes move {
                from {
                    transform: translate(-100px, -80px);
                }

                to {
                    transform: translate(180px, 100px);
                }
            }

            .container {
                position: relative;
                z-index: 1;
                width: 100%;
                max-width: 850px;
                padding: 85px 30px;
                text-align: center;
                border: 1px solid rgba(255,255,255,0.12);
                border-radius: 28px;
                background: rgba(255,255,255,0.045);
                backdrop-filter: blur(18px);
                -webkit-backdrop-filter: blur(18px);
                box-shadow: 0 30px 100px rgba(0,0,0,0.35);
                animation: appear 1s ease;
                transition: transform 0.4s, box-shadow 0.4s;
            }

            .container:hover {
                transform: translateY(-6px);
                box-shadow: 0 35px 110px rgba(0,0,0,0.45);
            }

            @keyframes appear {
                from {
                    opacity: 0;
                    transform: translateY(35px);
                }

                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            h1 {
                font-size: clamp(38px, 7vw, 76px);
                font-weight: 800;
                letter-spacing: -2px;
                color: #ffffff;
                text-shadow: 0 0 35px rgba(0, 153, 255, 0.35);
            }

            h1 span {
                background: linear-gradient(
                    90deg,
                    #55c8ff,
                    #2685ff,
                    #a0eaff
                );
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
            }

            .underline {
                width: 90px;
                height: 3px;
                margin: 30px auto 0;
                border-radius: 10px;
                background: linear-gradient(90deg, #168aff, #65e0ff);
                box-shadow: 0 0 18px #168aff;
            }

            .student-info {
                margin-top: 40px;
                padding-top: 28px;
                border-top: 1px solid rgba(255,255,255,0.15);
                animation: fadeIn 1.5s ease;
            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(15px);
                }

                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            .student-name {
                color: #ffffff;
                font-size: 21px;
                font-weight: 700;
                letter-spacing: 3px;
                margin-bottom: 12px;
            }

            .student-id {
                color: #78caff;
                font-size: 14px;
                letter-spacing: 2px;
            }

            @media (max-width: 500px) {
                .container {
                    padding: 65px 18px;
                }

                h1 {
                    letter-spacing: -1px;
                }

                .student-name {
                    font-size: 17px;
                    letter-spacing: 2px;
                }
            }
        </style>
    </head>

    <body>
        <div class="background">
            <div class="glow"></div>
        </div>

        <main class="container">
            <h1>Hello, <span>Express!</span></h1>

            <div class="underline"></div>

            <div class="student-info">
                <p class="student-name">LÊ NGỌC KHÔI</p>
                <p class="student-id">MSSV: CDCNTT18B16</p>
            </div>
        </main>
    </body>
    </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

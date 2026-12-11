
// ==========================================
// KHOI ELECTRONICS — GR-04
// DEVICE CONTROLLER
// Author: Le Ngoc Khoi
// ==========================================

const digits = document.querySelector('#digits');

if (digits) {

    // 01. CẤU HÌNH LCD 7 ĐOẠN

    const segmentMap = [
        '012345',
        '12',
        '01643',
        '01623',
        '5612',
        '05623',
        '056423',
        '012',
        '0123456',
        '012356'
    ];

    const shapes = [
        '8,4 44,4 50,10 44,16 8,16 2,10',
        '46,18 52,12 58,18 58,37 52,43 46,37',
        '46,50 52,44 58,50 58,69 52,75 46,69',
        '8,73 44,73 50,79 44,85 8,85 2,79',
        '0,50 6,44 12,50 12,69 6,75 0,69',
        '0,18 6,12 12,18 12,37 6,43 0,37',
        '8,39 44,39 50,45 44,51 8,51 2,45'
    ];

    const namespace = 'http://www.w3.org/2000/svg';

    // 02. HIỂN THỊ MÀN HÌNH LCD

    function renderLCD(value) {

        const svg = document.createElementNS(
            namespace,
            'svg'
        );

        svg.setAttribute('viewBox', '0 0 320 90');
        svg.setAttribute('aria-hidden', 'true');

        let x = 320 - [...value].reduce(
            (total, character) =>
                total + (character === '.' ? 18 : 64),
            0
        );

        for (const character of value) {

            // Hiển thị dấu thập phân
            if (character === '.') {

                const dot = document.createElementNS(
                    namespace,
                    'rect'
                );

                dot.setAttribute('x', x + 3);
                dot.setAttribute('y', 74);
                dot.setAttribute('width', 10);
                dot.setAttribute('height', 10);
                dot.setAttribute('fill', '#29392a');

                svg.appendChild(dot);

                x += 18;

                continue;
            }

            // Hiển thị từng đoạn của chữ số
            shapes.forEach((shape, index) => {

                const polygon = document.createElementNS(
                    namespace,
                    'polygon'
                );

                polygon.setAttribute('points', shape);

                polygon.setAttribute(
                    'transform',
                    `translate(${x} 0)`
                );

                const active = segmentMap[
                    Number(character)
                ].includes(String(index));

                polygon.setAttribute(
                    'fill',
                    active ? '#29392a' : '#aab694'
                );

                svg.appendChild(polygon);
            });

            x += 64;
        }

        digits.replaceChildren(svg);
    }

    // Nhận điểm trung bình từ Express
    renderLCD(digits.dataset.value);

    // 03. QUẢN LÝ TRẠNG THÁI THIẾT BỊ

    let isPoweredOn = true;
    let soundEnabled = false;
    let audioContext;

    const device = document.querySelector('.device');
    const powerButton = document.querySelector('#power');
    const soundButton = document.querySelector('#sound');
    const controls = document.querySelector('#controls');
    const indicator = document.querySelector('#indicator');
    const form = document.querySelector('#grade-form');
    const printButton = document.querySelector('#print');
    const clearButton = document.querySelector('.clear');

    // Đọc trạng thái âm thanh đã lưu
    try {

        soundEnabled =
            localStorage.getItem('gr04-sound') === 'true';

    } catch (error) {

        soundEnabled = false;
    }

    function updateSoundButton() {

        soundButton.textContent =
            'SOUND · ' + (soundEnabled ? 'ON' : 'OFF');

        soundButton.setAttribute(
            'aria-pressed',
            String(soundEnabled)
        );
    }

    updateSoundButton();

    // 04. ÂM THANH ĐIỆN TỬ RETRO

    async function beep(frequency = 620, duration = 0.07) {

        if (!soundEnabled) return;

        try {

            const AudioContext =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContext) return;

            audioContext =
                audioContext || new AudioContext();

            await audioContext.resume();

            const oscillator =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();

            const now = audioContext.currentTime;

            oscillator.type = 'square';
            oscillator.frequency.value = frequency;

            gain.gain.setValueAtTime(0.025, now);

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                now + duration
            );

            oscillator.connect(gain);
            gain.connect(audioContext.destination);

            oscillator.start(now);
            oscillator.stop(now + duration);

            oscillator.onended = () => {
                oscillator.disconnect();
                gain.disconnect();
            };

        } catch (error) {

            console.log('Audio unavailable');
        }
    }

    // 05. CÔNG TẮC BẬT/TẮT NGUỒN

    powerButton.addEventListener('click', () => {

        isPoweredOn = !isPoweredOn;

        device.classList.toggle(
            'off',
            !isPoweredOn
        );

        controls.disabled = !isPoweredOn;

        clearButton.tabIndex = isPoweredOn ? 0 : -1;

        powerButton.textContent =
            'POWER · ' + (isPoweredOn ? 'ON' : 'OFF');

        powerButton.setAttribute(
            'aria-pressed',
            String(isPoweredOn)
        );

        indicator.textContent =
            isPoweredOn ? '● ON' : '○ OFF';

        beep(isPoweredOn ? 850 : 300, 0.12);
    });

    // 06. CÔNG TẮC ÂM THANH

    soundButton.addEventListener('click', () => {

        soundEnabled = !soundEnabled;

        try {

            localStorage.setItem(
                'gr04-sound',
                String(soundEnabled)
            );

        } catch (error) {

            // Bỏ qua nếu trình duyệt chặn lưu trữ
        }

        updateSoundButton();

        beep(750);
    });

    // 07. ÂM THANH KHI NHẬP DỮ LIỆU

    document.querySelectorAll('input').forEach(input => {

        input.addEventListener('input', () => {

            if (isPoweredOn) {

                beep(520, 0.04);
            }
        });
    });

    // 08. NÚT TÍNH ĐIỂM

    form.addEventListener('submit', event => {

        if (!isPoweredOn) {

            event.preventDefault();
            return;
        }

        if (soundEnabled) {

            event.preventDefault();

            beep(1000, 0.15);

            setTimeout(() => {
                HTMLFormElement.prototype.submit.call(form);
            }, 180);
        }
    });

    // 09. NÚT AC — XÓA DỮ LIỆU

    clearButton.addEventListener('click', event => {

        if (!isPoweredOn) {

            event.preventDefault();
            return;
        }

        if (soundEnabled) {

            event.preventDefault();

            beep(350);

            setTimeout(() => {
                window.location.href = '/';
            }, 100);
        }
    });

    // 10. IN PHIẾU KẾT QUẢ

    if (printButton) {

        printButton.addEventListener('click', () => {

            beep(850);

            window.print();
        });
    }
}

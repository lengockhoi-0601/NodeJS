
function calculate(num1, num2, operator) {
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        throw new Error('Vui lòng nhập hai số hợp lệ!');
    }

    switch (operator) {
        case 'add':
            return num1 + num2;

        case 'subtract':
            return num1 - num2;

        case 'multiply':
            return num1 * num2;

        case 'divide':
            if (num2 === 0) {
                throw new Error('Không thể chia cho 0!');
            }
            return num1 / num2;

        default:
            throw new Error('Phép tính không hợp lệ!');
    }
}

module.exports = { calculate };

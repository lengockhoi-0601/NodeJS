
const calculatorModel = require('../models/calculatorModel');

// Hiển thị giao diện máy tính
exports.getCalculator = (req, res) => {
    res.render('calculator', {
        result: null,
        error: null,
        num1: '',
        num2: '',
        operator: 'add'
    });
};

// Xử lý phép tính
exports.calculate = (req, res) => {
    const { num1, num2, operator } = req.body;

    try {
        const result = calculatorModel.calculate(
            num1,
            num2,
            operator
        );

        res.render('calculator', {
            result,
            error: null,
            num1,
            num2,
            operator
        });

    } catch (error) {
        res.status(400).render('calculator', {
            result: null,
            error: error.message,
            num1,
            num2,
            operator
        });
    }
};

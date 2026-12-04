
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const calculatorController = require('./controllers/calculatorController');

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Sử dụng CSS
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', calculatorController.getCalculator);
app.post('/calculate', calculatorController.calculate);

// Khởi động server
app.listen(3000, () => {
    console.log('MVC Calculator đang chạy tại http://localhost:3000');
});

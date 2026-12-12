const Task = require('../models/Task');
const mongoose = require('mongoose');

const priorities = ['low', 'medium', 'high'];
const statuses = ['pending', 'in-progress', 'completed'];

const fields = [
    'title',
    'description',
    'deadline',
    'priority',
    'status'
];

// Xu ly loi
const handleError = (res, error) => {
    if (
        error.name === 'ValidationError' ||
        error.name === 'CastError'
    ) {
        return res.status(400).json({
            message: error.message
        });
    }

    console.error(error);

    return res.status(500).json({
        message: 'Loi may chu'
    });
};

// Kiem tra ID
const validId = (id) => {
    return mongoose.isObjectIdOrHexString(id);
};

// Kiem tra du lieu dau vao
const validateBody = (body) => {
    if (!body || typeof body !== 'object' ||
        Array.isArray(body)) {
        return 'Du lieu phai la JSON object';
    }

    if (Object.keys(body).length === 0) {
        return 'Du lieu khong duoc de trong';
    }

    for (const key of Object.keys(body)) {
        if (!fields.includes(key)) {
            return `Thuoc tinh khong hop le: ${key}`;
        }

        if (typeof body[key] !== 'string') {
            return `${key} phai la chuoi`;
        }
    }

    if ('deadline' in body &&
        Number.isNaN(Date.parse(body.deadline))) {
        return 'Thoi han khong hop le';
    }

    return null;
};

// GET /api/tasks
// Lay danh sach va loc cong viec
exports.getTasks = async (req, res) => {
    try {
        const filter = {};
        const { status, priority } = req.query;

        if (status !== undefined) {
            if (!statuses.includes(status)) {
                return res.status(400).json({
                    message: 'Trang thai khong hop le'
                });
            }

            filter.status = status;
        }

        if (priority !== undefined) {
            if (!priorities.includes(priority)) {
                return res.status(400).json({
                    message: 'Muc uu tien khong hop le'
                });
            }

            filter.priority = priority;
        }

        const tasks = await Task.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json(tasks);
    } catch (error) {
        handleError(res, error);
    }
};

// GET /api/tasks/:id
exports.getTaskById = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                message: 'ID khong hop le'
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json(task);
    } catch (error) {
        handleError(res, error);
    }
};

// POST /api/tasks
exports.createTask = async (req, res) => {
    try {
        const errorMessage = validateBody(req.body);

        if (errorMessage) {
            return res.status(400).json({
                message: errorMessage
            });
        }

        const task = await Task.create(req.body);

        res.status(201).json({
            message: 'Them cong viec thanh cong',
            data: task
        });
    } catch (error) {
        handleError(res, error);
    }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                message: 'ID khong hop le'
            });
        }

        const errorMessage = validateBody(req.body);

        if (errorMessage) {
            return res.status(400).json({
                message: errorMessage
            });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            message: 'Cap nhat thanh cong',
            data: task
        });
    } catch (error) {
        handleError(res, error);
    }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                message: 'ID khong hop le'
            });
        }

        const task = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!task) {
            return res.status(404).json({
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            message: 'Xoa cong viec thanh cong'
        });
    } catch (error) {
        handleError(res, error);
    }
};
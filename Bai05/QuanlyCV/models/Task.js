const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Tieu de khong duoc de trong'],
            trim: true
        },
        description: {
            type: String,
            default: '',
            trim: true
        },
        deadline: {
            type: Date,
            required: [true, 'Vui long nhap thoi han']
        },
        priority: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium'
        },
        status: {
            type: String,
            enum: ['pending', 'in-progress', 'completed'],
            default: 'pending'
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Task', taskSchema);
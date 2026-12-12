
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Static files
app.use(express.static(
    path.join(__dirname, "public")
));

// API information
app.get("/api", (req, res) => {
    res.status(200).json({
        message: "Khoi Task Manager RESTful API",
        student: "Le Ngoc Khoi",
        mssv: "CDCNTT18B16"
    });
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Route not found
app.use((req, res) => {
    res.status(404).json({
        message: "Khong tim thay duong dan"
    });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.message);

    const status = err.status || 500;

    res.status(status).json({
        message: status === 500
            ? "Loi may chu"
            : err.message
    });
});

// Start server
const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log("================================");
            console.log("KHOI TASK MANAGER");
            console.log("Student: Le Ngoc Khoi");
            console.log("MSSV: CDCNTT18B16");
            console.log(`Website: http://localhost:${PORT}`);
            console.log(`API: http://localhost:${PORT}/api/tasks`);
            console.log("================================");
        });

    } catch (error) {
        console.error("Khoi dong that bai:", error.message);
        process.exit(1);
    }
}

startServer();

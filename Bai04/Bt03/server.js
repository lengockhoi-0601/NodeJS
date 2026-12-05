
require("dotenv").config();

const express = require("express");
const path = require("path");

const logger = require("./middleware/logger");

const {
    requestCounter,
    getStats
} = require("./middleware/requestCounter");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(logger);
app.use(requestCounter);

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Trang chu
app.get("/", (req, res) => {
    res.status(200).sendFile(path.join(__dirname, "views", "home.html"));
});

// Trang tin tuc
app.get("/news", (req, res) => {
    res.status(200).sendFile(path.join(__dirname, "views", "news.html"));
});


// Trang quan tri - kiem tra ma truy cap
app.get("/admin", (req, res) => {
    const accessCode = req.query.code;
    const adminCode = process.env.ADMIN_CODE || "KHOI2026";

    // Chua nhap ma: hien thi trang dang nhap
    if (!accessCode) {
        return res.status(200).sendFile(
            path.join(__dirname, "views", "admin-login.html")
        );
    }

    // Nhap sai ma: tu choi truy cap
    if (accessCode !== adminCode) {
        return res.status(403).sendFile(
            path.join(__dirname, "views", "403.html")
        );
    }

    // Nhap dung ma: hien thi trang quan tri
    res.status(200).sendFile(
        path.join(__dirname, "views", "admin.html")
    );
});


// Trang thong ke
app.get("/stats", (req, res) => {
    res.status(200).sendFile(
        path.join(__dirname, "views", "stats.html")
    );
});
// Trang giao dien API Explorer
app.get("/api", (req, res) => {
    res.status(200).sendFile(
        path.join(__dirname, "views", "api.html")
    );
});
// API cung cap du lieu cho Dashboard
app.get("/api/stats", (req, res) => {
    res.status(200).json(getStats());
});
// Xu ly trang khong ton tai
app.use((req, res) => {
    res.status(404).sendFile(
        path.join(__dirname, "views", "404.html")
    );
});

// Khoi dong server
app.listen(PORT, () => {
    console.log("------------------------------------");
    console.log("KHOI ACCESS SYSTEM");
    console.log(`Server dang chay tai: http://localhost:${PORT}`);
    console.log("------------------------------------");
});

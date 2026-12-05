
function logger(req, res, next) {
    const now = new Date().toLocaleString("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh"
    });

    console.log("------------------------------------");
    console.log(`[${now}]`);
    console.log(`Method: ${req.method}`);
    console.log(`URL: ${req.originalUrl}`);
    console.log("------------------------------------");

    next();
}

module.exports = logger;

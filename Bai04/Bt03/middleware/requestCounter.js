
let totalRequests = 0;
let successRequests = 0;
let forbiddenRequests = 0;
let notFoundRequests = 0;

function requestCounter(req, res, next) {
    // Khong tinh request cap nhat du lieu Dashboard
    if (req.path === "/api/stats") {
        return next();
    }

    totalRequests++;

    res.on("finish", () => {
        if (res.statusCode === 200) {
            successRequests++;
        } else if (res.statusCode === 403) {
            forbiddenRequests++;
        } else if (res.statusCode === 404) {
            notFoundRequests++;
        }

        console.log(`HTTP Status: ${res.statusCode}`);
        console.log(`Tong request: ${totalRequests}`);
    });

    next();
}

function getStats() {
    return {
        totalRequests,
        successRequests,
        forbiddenRequests,
        notFoundRequests
    };
}

module.exports = {
    requestCounter,
    getStats
};

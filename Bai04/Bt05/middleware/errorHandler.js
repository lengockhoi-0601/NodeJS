const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const status = err.status || 500;

    const message = status === 500
        ? 'Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.'
        : err.message;

    console.error(`[ERROR ${status}] ${err.message}`);

    res.status(status).render('error', {
        status,
        message
    });
};

module.exports = errorHandler;
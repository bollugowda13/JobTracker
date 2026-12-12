function notFound(req, res, next) {
    const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
    error.statusCode = 404;

    next(error);
}

function errorHandler(error, req, res, next) {
    // Handle invalid JSON requests
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            success: false,
            message: 'Invalid JSON request body.'
        });
    }

    const statusCode = error.statusCode || error.status || 500;

    // Log unexpected server errors
    if (statusCode >= 500) {
        console.error('Server Error:', error);
    }

    res.status(statusCode).json({
        success: false,
        message: statusCode >= 500
            ? 'Internal server error.'
            : error.message
    });
}

module.exports = {
    notFound,
    errorHandler
};

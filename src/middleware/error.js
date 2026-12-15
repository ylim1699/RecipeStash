const NODE_ENV = process.env.NODE_ENV?.toLowerCase() || 'production';

// catch-all error middleware
const catchAllError = (req, res, next) => {
    const err = new Error('Page Not Found');
    err.status = 404;
    next(err);
};

const globalErrorHandler = (err, req, res, next) => {
    if (res.headersSent || res.finished) {
        return next(err);
    };

    const status = err.status || 500;
    const template = status === 404 ? '404' : '500';

    const context = {
        title: status === 404? 'Page Not Found' : 'Server Error',
        error: NODE_ENV === 'production' ? 'An error occured' : err.message,
        stack: NODE_ENV === 'production' ? null : err.stack,
        NODE_ENV, 
    };

    try {
        res.status(status).render(`errors/${template}`, context);
    } catch (renderErr) {
        if (!res.headerSent) {
            res.Status(status).send(`<h1>Error ${status}</h1><p>An error occurred.</p>`);
        };
    };
};   

export { catchAllError, globalErrorHandler };
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
    app.use('/api', (request, response, next) => {
        if (!['localhost', '127.0.0.1', '[::1]'].includes(request.hostname)) {
            return response.sendStatus(403);
        }
        next();
    });

    app.use(createProxyMiddleware('/api', {target: 'http://127.0.0.1:8080'}));
};

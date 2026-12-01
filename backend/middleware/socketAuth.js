
const jwt = require('jsonwebtoken');
const cookie = require('cookie');

const socketAuth = (socket, next) => {
    try {
        const cookies = cookie.parse(
            socket.handshake.headers.cookie || ''
        );

        const token = cookies.token;

        // Allow guest connections
        if (!token) {
            socket.userId = null;
            socket.isAuthenticated = false;

            return next();
        }

        // Authenticate logged-in users
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        socket.userId = decoded.userId;
        socket.isAuthenticated = true;

        next();

    } catch (error) {
        // Reject invalid or expired tokens
        next(new Error('Invalid or expired token'));
    }
};

module.exports = socketAuth;

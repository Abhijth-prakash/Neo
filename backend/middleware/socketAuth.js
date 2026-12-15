const { verifySocketTicket } = require('../utils/socketTicket');

const socketAuth = (socket, next) => {
    try {
        const ticket = socket.handshake.auth?.ticket;

        if (ticket === undefined) {
            socket.userId = null;
            socket.userName = null;
            socket.isAuthenticated = false;
            return next();
        }

        if (typeof ticket !== 'string' || !ticket) {
            return next(new Error('Invalid socket credential'));
        }

        const decoded = verifySocketTicket(ticket);
        if (!decoded.userId || !Number.isFinite(decoded.sessionExp) ||
            decoded.sessionExp <= Math.floor(Date.now() / 1000)) {
            return next(new Error('Session expired'));
        }

        socket.userId = decoded.userId;
        socket.userName = decoded.name || null;
        socket.sessionExp = decoded.sessionExp;
        socket.isAuthenticated = true;
        return next();
    } catch (error) {
        return next(new Error('Invalid or expired socket credential'));
    }
};

module.exports = socketAuth;

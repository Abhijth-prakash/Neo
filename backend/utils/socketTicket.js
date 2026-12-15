const jwt = require('jsonwebtoken');
const { createHmac } = require('crypto');

// Domain-separated signing key: socket tickets cannot be used as REST JWTs.
const signingKey = () => createHmac('sha256', process.env.JWT_SECRET)
    .update('neo:socket-ticket:v1')
    .digest();

const options = { algorithm: 'HS256', audience: 'neo-socket', issuer: 'neo' };

const createSocketTicket = (user) => {
    const remaining = user.exp - Math.floor(Date.now() / 1000);
    if (!user.userId || !Number.isFinite(remaining) || remaining <= 0) {
        throw new Error('Session expired');
    }

    return jwt.sign({
        userId: user.userId,
        name: user.name,
        sessionExp: user.exp
    }, signingKey(), { ...options, expiresIn: Math.min(60, remaining) });
};

const verifySocketTicket = (ticket) => jwt.verify(ticket, signingKey(), {
    algorithms: ['HS256'],
    audience: options.audience,
    issuer: options.issuer
});

module.exports = { createSocketTicket, verifySocketTicket };

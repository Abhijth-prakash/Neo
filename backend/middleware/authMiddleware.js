
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        
        const token = req.cookies.token;
        console.log(token,from ,"middileware")

        if (!token) {
            return res.status(401).json({
                message: 'Authentication required. Please login.'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        console.error('Authentication error:', error.message);

        return res.status(401).json({
            message: 'Invalid or expired token. Please login again.'
        });
    }
};

module.exports = authMiddleware;

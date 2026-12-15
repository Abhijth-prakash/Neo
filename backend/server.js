require('dotenv').config();

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const socketAuth = require('./middleware/socketAuth');
const connectDB = require('./config/db');
const routes = require('./routes');
const logger = require('./config/logger');
const session = require('express-session');
const passport = require('./config/passport');
const { generateResponse } = require('./services/aiService');
const { saveMessage } = require('./controller/messageController');

const app = express();

// Trust Render reverse proxy
app.set('trust proxy', 1);

const server = http.createServer(app);

const port = process.env.PORT || 8000;

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const isProduction = process.env.NODE_ENV === 'production';

// CORS configuration
const corsOptions = {
    origin: CLIENT_URL,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true
};

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

// OAuth session configuration
app.use(
    session({
        name: 'neo.oauth.sid',
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: isProduction,
            sameSite: 'lax',
            maxAge: 10 * 60 * 1000
        }
    })
);

// Initialize Passport
app.use(passport.initialize());

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        service: 'Neo Backend'
    });
});

// Register routes
app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'private, no-store');
    // CORS alone does not stop cross-site form submissions.
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) &&
        req.headers.origin && req.headers.origin !== CLIENT_URL) {
        return res.status(403).json({ message: 'Untrusted request origin' });
    }
    next();
}, routes);

// Socket.IO setup
const io = new Server(server, {
    cors: {
        origin: CLIENT_URL,
        methods: ['GET', 'POST'],
        credentials: true
    }
});

io.use(socketAuth);

// Socket.IO connection
io.on('connection', (socket) => {
    logger.info('Socket connected', {
        socketId: socket.id
    });

    socket.on('send-message', async (message) => {
        logger.info('Socket message received', {
            socketId: socket.id
        });

        try {
            if (socket.isAuthenticated &&
                socket.sessionExp <= Math.floor(Date.now() / 1000)) {
                socket.emit('receive-message', 'Your session has expired. Please sign in again.');
                socket.disconnect(true);
                return;
            }

            if (typeof message !== 'string' || !message.trim()) {
                return;
            }

            // Generate AI response
            const botReply = await generateResponse(
                message,
                socket.userName
            );

            // Save history only for authenticated users
            if (socket.isAuthenticated && socket.userId) {
                await saveMessage(
                    socket.userId,
                    null,
                    'user',
                    message
                );

                await saveMessage(
                    socket.userId,
                    null,
                    'bot',
                    botReply
                );
            }

            // Send AI response to frontend
            socket.emit('receive-message', botReply);

        } catch (error) {
            logger.error('AI message processing failed', {
                socketId: socket.id,
                error: error.message,
                stack: error.stack
            });

            socket.emit(
                'receive-message',
                'Sorry, something went wrong. Please try again.'
            );
        }
    });

    socket.on('disconnect', (reason) => {
        logger.info('Socket disconnected', {
            socketId: socket.id,
            reason
        });
    });
});

// Start server
const startServer = async () => {
    try {
        await connectDB();

        server.listen(port, '0.0.0.0', () => {
            logger.info(`Server is running on port ${port}`);
        });

    } catch (error) {
        logger.error('Server startup failed', {
            error: error.message,
            stack: error.stack
        });

        process.exit(1);
    }
};

startServer();
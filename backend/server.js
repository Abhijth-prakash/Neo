
require('dotenv').config();

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const socketAuth = require('./middleware/socketAuth');
const { getUserById } = require('./services/userService');
const connectDB = require('./config/db');
const handleChatbotMessage = require('./chatbot/chatbot');
const routes = require('./routes');
const logger = require('./config/logger');
const { saveMessage } = require('./controller/messageController');
const app = express();
const server = http.createServer(app);

const port = process.env.PORT || 8000;

// CORS configuration
const corsOptions = {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true
};

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

// Register routes
app.use('/api', routes);

// Socket.IO setup
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST'],
        credentials: true
    }
});

io.use(socketAuth);

// Socket.IO connection
io.on('connection', async (socket) => {
    logger.info('Socket connected', {
        socketId: socket.id
    });

const state = {
    userName: '',
    waitingForName: false
};

if (socket.isAuthenticated && socket.userId) {
    const user = await getUserById(socket.userId);

    state.userName = user?.name || '';
}

    

    socket.on('send-message', async (message) => {
        logger.info('Socket message received', {
            socketId: socket.id
        });

        try {

            await saveMessage(
    socket.userId,
    socket.id,
    'user',
    message
);
            const botReply = handleChatbotMessage(message, state);


            await saveMessage(
    socket.userId,
    socket.id,
    'bot',
    botReply
);

            socket.emit('receive-message', botReply);

        } catch (error) {
            logger.error('Chatbot message processing failed', {
                socketId: socket.id,
                error: error.message,
                stack: error.stack
            });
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

        server.listen(port, () => {
            logger.info(`Server is running on http://localhost:${port}`);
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

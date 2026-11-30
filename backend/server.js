
require('dotenv').config();

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const connectDB = require('./config/db');
const handleChatbotMessage = require('./chatbot/chatbot');
const routes = require('./routes');

const app = express();
const server = http.createServer(app);

const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

// Register routes
app.use('/api/auth', routes);



// Socket.IO setup
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST']
    }
});



// Socket.IO connection
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    const state = {
        userName: '',
        waitingForName: false
    };

    socket.on('send-message', (message) => {
        console.log('Received message:', message);

        const botReply = handleChatbotMessage(message, state);

        socket.emit('receive-message', botReply);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Start server
const startServer = async () => {
    try {
        await connectDB();

        server.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error);
    }
};

startServer();

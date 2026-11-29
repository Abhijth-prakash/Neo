
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

const port = 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Socket.IO setup
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST']
    }
});

// HTTP route
app.get('/', (req, res) => {
    res.send('This is my server');
});

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Conversation state for each connected user
    let userName = '';
    let waitingForName = false;

    socket.on('send-message', (message) => {
        console.log('Received message:', message);

        let botReply = '';

        const userMessage = message.toLowerCase().trim();

        // Task 5: Reset conversation
        if (userMessage === 'reset') {
            userName = '';
            waitingForName = false;

            botReply = 'Conversation reset successfully!';
        }

        // Forget user's name
        else if (userMessage === 'forget my name') {
            userName = '';
            waitingForName = false;

            botReply = "Okay, I'll forget your name.";
        }

        // Start conversation again
        else if (userMessage === 'start again') {
            userName = '';
            waitingForName = true;

            botReply = "Hello! What's your name?";
        }

        // Check if chatbot is waiting for the user's name
        else if (waitingForName) {
            userName = message.trim();
            waitingForName = false;

            botReply = `Nice to meet you, ${userName}!`;
        }

        // Handle normal messages
        else {
            const savedMessages = [
                {
                    message: 'hi',
                    reply: userName
                        ? `HI ${userName}!`
                        : "I don't know your name yet."
                },
                {
                    message: 'hello',
                    reply: userName
                        ? `HI ${userName}!`
                        : "I don't know your name yet."
                },
                {
                    message: 'hey',
                    reply: userName
                        ? `HI ${userName}!`
                        : "I don't know your name yet."
                },
                {
                    message: 'good evening',
                    reply: `Good evening${userName ? ', ' + userName : ''}!`
                },
                {
                    message: 'good morning',
                    reply: `Good morning${userName ? ', ' + userName : ''}!`
                },
                {
                    message: 'what is your name',
                    reply: 'My name is ChatBot!'
                },
                {
                    message: 'who are you',
                    reply: 'I am your personal chatbot.'
                },
                {
                    message: 'how are you',
                    reply: `I'm doing great${userName ? ', ' + userName : ''}!`
                },
                {
                    message: 'what is my name',
                    reply: userName
                        ? `Your name is ${userName}!`
                        : "I don't know your name yet."
                },
                {
                    message: 'who am i',
                    reply: userName
                        ? `You are ${userName}!`
                        : "I don't know your name yet."
                }
            ];

            const search = savedMessages.find(
                item => item.message === userMessage
            );

            if (search) {
                botReply = search.reply;

                // Start waiting for the user's name
                if (
                    userMessage === 'hi' ||
                    userMessage === 'hello' ||
                    userMessage === 'hey'
                ) {
                    waitingForName = true;
                }
            } else {
                botReply = "Sorry, I can't answer that.";
            }
        }

        socket.emit('receive-message', botReply);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Start server
server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

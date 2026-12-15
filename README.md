
# 🤖 Neo — AI-Powered Personal Assistant

## 🌐 Live Demo

**[Try Neo — AI-Powered Personal Assistant](https://neo-three-nu.vercel.app)**


Neo is a full-stack AI-powered chatbot designed to deliver natural, intelligent, and real-time conversations.

Built with React, TypeScript, Node.js, Express, MongoDB, and Socket.IO, Neo integrates the Groq API to generate AI responses while providing user authentication, personalized interactions, and persistent chat history.

## 🚀 Features

- Real-time bidirectional communication using Socket.IO
- AI-powered responses through Groq API
- Personalized conversations for authenticated users
- JWT-based authentication using HTTP-only cookies
- Google OAuth 2.0 authentication
- Guest access without registration
- Persistent chat history for authenticated users
- Storage of the latest 10 messages with timestamps
- Markdown rendering and code block support
- AI token usage tracking
- Password hashing using bcrypt
- Structured application logging using Winston
- Modular backend architecture
- Responsive user interface

## 🛠️ Tech Stack

### Frontend

- React.js
- TypeScript
- Tailwind CSS
- Vite
- React Router
- React Hook Form
- Axios
- Socket.IO Client
- React Markdown
- Lucide React

### Backend

- Node.js
- Express.js
- Socket.IO
- MongoDB
- Mongoose
- JWT
- Passport.js
- bcrypt
- Winston

### Artificial Intelligence

- Groq SDK
- GPT-OSS 120B
- LLM API Integration
- System Prompt Engineering
- Token Usage Tracking

### Development Tools

- Git & GitHub
- Postman
- VS Code
- Linux
- Nodemon

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[React + TypeScript Client]
    B[Express Server]
    C[Authentication Middleware]
    D[Socket.IO Server]
    E[AI Service]
    F[Groq API]
    G[MongoDB]
    H[Winston Logger]

    A <-->|REST API| B
    A <-->|Real-time Communication| D
    B --> C
    C --> G
    D --> C
    D --> E
    E <-->|AI Completion| F
    D -->|Save Chat History| G
    B --> H
    D --> H
    E --> H
```

## 📂 Project Structure

```text
Neo/
├── backend/
│   ├── chatbot/
│   ├── config/
│   │   ├── db.js
│   │   ├── logger.js
│   │   └── passport.js
│   ├── controller/
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── socketAuth.js
│   ├── model/
│   │   ├── User.js
│   │   └── Message.js
│   ├── routes/
│   ├── services/
│   │   ├── aiService.js
│   │   └── userService.js
│   ├── server.js
│   └── package.json
│
└── client/
    ├── public/
    ├── src/
    │   ├── api/
    │   ├── assets/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── types/
    │   ├── App.tsx
    │   └── main.tsx
    └── package.json
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- Groq API Key
- Google OAuth Credentials
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Abhijth-prakash/Neo.git
cd Neo
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

```env
PORT=8000
NODE_ENV=development

MONGO_URI=mongodb://localhost:27017/neo

JWT_SECRET=your_jwt_secret
SESSION_SECRET=your_session_secret

GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:8000/api/auth/google/callback

CLIENT_URL=http://localhost:5173
```

Never commit your `.env` file or expose API keys and authentication secrets.

### 3. Start the backend server

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:8000
```

### 4. Configure the frontend

Open another terminal.

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🔌 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Authenticate a user |
| GET | /api/auth/profile | Retrieve user profile |
| GET | /api/auth/logout | Log out the user |
| GET | /api/auth/google | Initiate Google OAuth |
| GET | /api/auth/google/callback | Google OAuth callback |

### Messages

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/messages | Retrieve authenticated user's chat history |

## ⚡ Socket.IO Events

| Event | Direction | Description |
|-------|-----------|-------------|
| connection | Client → Server | Establish socket connection |
| send-message | Client → Server | Send user message |
| receive-message | Server → Client | Receive AI-generated response |
| disconnect | Connection lifecycle | Handle disconnection |

## 🧠 AI Message Processing

1. The user sends a message through the chat interface.
2. Socket.IO delivers the message to the backend.
3. The AI service constructs a personalized system prompt.
4. The message is sent to the Groq API.
5. The AI-generated response is returned to the backend.
6. Token consumption is tracked and logged.
7. Messages are stored in MongoDB for authenticated users.
8. The response is delivered to the frontend through Socket.IO.

## 🔐 Authentication and Security

Neo implements authentication and access control through:

- JWT-based authentication
- HTTP-only authentication cookies
- bcrypt password hashing
- Google OAuth 2.0
- Protected REST API endpoints
- Socket-level authentication middleware
- Credential-based CORS configuration
- Environment variable management
- Server-side message validation

Guest users can interact with Neo without creating an account. However, persistent conversation history is available only to authenticated users.

## 📊 AI Usage Monitoring

Neo tracks AI API consumption using an internal usage counter.

The tracked metrics include:

- Total API requests
- Prompt tokens
- Completion tokens
- Total tokens consumed

Usage statistics are recorded through Winston logs for monitoring and debugging.

The current counters are stored in memory and reset when the backend server restarts.

## 📌 Future Improvements

- [ ] Multi-turn conversational context
- [ ] Multiple conversation sessions
- [ ] Long-term AI memory
- [ ] Streaming AI responses
- [ ] File and document uploads
- [ ] Voice input and output
- [ ] Retrieval-Augmented Generation (RAG)
- [ ] Vector database integration
- [ ] AI tool calling
- [ ] Web search integration
- [ ] Rate limiting
- [ ] Persistent AI usage analytics
- [ ] Docker containerization
- [ ] Automated testing and CI/CD
- [ ] Cloud deployment

## 🎯 Project Objectives

Neo is an ongoing software engineering project focused on exploring:

- Artificial Intelligence integration
- Real-time communication protocols
- Backend architecture
- Authentication and authorization
- Database management
- API development
- Prompt engineering
- AI application development

The long-term vision is to evolve Neo from a conversational chatbot into a capable personal AI assistant with memory, tools, and agentic capabilities.



---

**Neo — Building beyond conversations.**

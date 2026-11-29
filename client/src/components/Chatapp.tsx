import { useEffect, useState } from 'react';
import type { Message } from '../types/chat';
import socket from '../services/socket';

function Chatapp() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        const handleConnect = () => {
            console.log('Connected:', socket.id);
        };

        const handleReceiveMessage = (message: string) => {
            setMessages((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    text: message,
                    sender: 'bot',
                },
            ]);
        };

        socket.on('connect', handleConnect);
        socket.on('receive-message', handleReceiveMessage);

        return () => {
            socket.off('connect', handleConnect);
            socket.off('receive-message', handleReceiveMessage);
        };
    }, []);

    const sendMessage = () => {
        if (!input.trim()) return;

        const newMessage: Message = {
            id: crypto.randomUUID(),
            text: input,
            sender: 'user',
        };

        setMessages((prev) => [...prev, newMessage]);

        socket.emit('send-message', input);

        setInput('');
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-6">

            <div className="w-full max-w-xl bg-gray-900 rounded-xl p-6">

                <h1 className="text-2xl font-bold mb-6">
                    Real-time Chatbot
                </h1>

                <div className="h-96 overflow-y-auto space-y-4 mb-6">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${
                                message.sender === 'user'
                                    ? 'justify-end'
                                    : 'justify-start'
                            }`}
                        >
                            <div className={`p-3 rounded-xl max-w-[80%] ${
                                message.sender === 'user'
                                    ? 'bg-blue-600'
                                    : 'bg-gray-700'
                            }`}>
                                {message.text}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex gap-2">
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') sendMessage();
                        }}
                        placeholder="Type your message..."
                        className="flex-1 bg-gray-800 rounded-lg px-4 py-3 outline-none"
                    />

                    <button
                        onClick={sendMessage}
                        className="bg-blue-600 hover:bg-blue-700 px-5 rounded-lg"
                    >
                        Send
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Chatapp

import { io } from 'socket.io-client';

const socket = io(new URL(import.meta.env.VITE_API_URL).origin, {
    withCredentials: true
});

socket.on('connect', () => {
    console.log('Socket connected:', socket.id);
});

socket.on('connect_error', (error) => {
    console.error('Socket connection failed:', error.message);
});

socket.on('disconnect', (reason) => {
    console.log('Socket disconnected:', reason);
});

export default socket;
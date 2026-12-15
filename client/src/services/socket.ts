import { io } from 'socket.io-client';
import axios from 'axios';
import axiosInstance from '../api/axiosInstance';

const backendOrigin = new URL(
    import.meta.env.VITE_API_URL || 'http://localhost:8000'
).origin;

// Get a fresh, short-lived socket credential on each handshake/reconnect.
// The main login cookie stays HTTP-only on the frontend origin.
const socket = io(backendOrigin, {
    autoConnect: false,
    withCredentials: false,
    auth: (callback) => {
        void axiosInstance.post('/auth/socket-ticket')
            .then(({ data }) => callback({ ticket: data.ticket }))
            .catch((error: unknown) => {
                if (axios.isAxiosError(error) && error.response?.status === 401) {
                    callback({}); // Guest chat remains available.
                    return;
                }
                console.error('Unable to obtain socket credentials');
                callback({ ticket: 'unavailable' }); // Fail closed, not as guest.
            });
    }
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

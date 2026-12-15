import axios from 'axios';

const directApiURL = `${(import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '').replace(/\/api$/, '')}/api`;

// Production REST and OAuth requests use the frontend origin via Vercel.
export const apiBaseURL = import.meta.env.PROD ? '/api' : directApiURL;

const axiosInstance = axios.create({
    baseURL: apiBaseURL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

export default axiosInstance;
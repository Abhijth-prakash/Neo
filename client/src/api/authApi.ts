
import axiosInstance, { apiBaseURL } from './axiosInstance';

interface RegisterData {
    name: string;
    email: string;
    password: string;
}

export const registerUser = async (data: RegisterData) => {
    const response = await axiosInstance.post('/auth/register', data);

    return response.data;
};

interface LoginData {
    email: string;
    password: string;
}

export const loginUser = async (data: LoginData) => {
    const response = await axiosInstance.post('/auth/login', data);
    return response.data;
};


export const getProfile = async () => {
    const response = await axiosInstance.get('/auth/profile');
    return response.data;
};


export const logout = async () => {
    const response = await axiosInstance.post('/auth/logout');
    return response.data;
};

export const googleLogin = () => {
    window.location.href = `${apiBaseURL}/auth/google`;
};
import axiosInstance from './axiosInstance';


export const getMessages = async () => {
    const response = await axiosInstance.get('/messages');
    return response.data;
};
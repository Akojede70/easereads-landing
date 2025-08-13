import axiosInstance from './axios-Instance';

export const getAllBlogs = async () => {
    const response = await axiosInstance.get('/api/v2/blogs');
    return response.data;
};
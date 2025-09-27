import axios from 'axios';

const API_BASE_URL = 'https://api.example.com'; // Replace with your actual API base URL

export const uploadResume = async (formData: FormData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/upload`, formData);
        return response.data;
    } catch (error: any) {
        throw new Error('Error uploading resume: ' + error.message);
    }
};

export const generateQuestions = async (role: string, difficulty: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/questions`, {
            params: { role, difficulty },
        });
        return response.data;
    } catch (error: any) {
        throw new Error('Error generating questions: ' + error.message);
    }
};

export const scoreInterview = async (interviewData: any) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/score`, interviewData);
        return response.data;
    } catch (error: any) {
        throw new Error('Error scoring interview: ' + error.message);
    }
};
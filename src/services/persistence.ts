import { Candidate } from '../types';

const LOCAL_STORAGE_KEY = 'interviewData';

export const saveInterviewData = (data: Candidate) => {
    const existingData = getInterviewData();
    existingData.push(data);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existingData));
};

export const getInterviewData = (): Candidate[] => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

export const clearInterviewData = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
};
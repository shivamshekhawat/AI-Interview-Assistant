export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  resumeFile?: File;
  score: number;
  summary: string;
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: string;
  completedAt?: string;
}

export interface Question {
  id: string;
  text: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number;
  category: string;
  type: 'mcq' | 'text';
  options?: string[];
  correct?: string;
}

export interface Answer {
  questionId: string;
  text: string;
  timeSpent: number;
  score: number;
  feedback: string;
}

export interface InterviewSession {
  candidateId: string;
  questions: Question[];
  answers: Answer[];
  currentQuestionIndex: number;
  isActive: boolean;
  isPaused: boolean;
  startTime: string;
  endTime?: string;
  timeRemaining: number;
}

export interface AppState {
  candidates: Candidate[];
  currentSession: InterviewSession | null;
  isLoading: boolean;
  error: string | null;
}

export type Difficulty = 'easy' | 'medium' | 'hard';
export type InterviewStatus = 'pending' | 'in-progress' | 'completed';
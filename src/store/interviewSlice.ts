import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InterviewSession, Question, Answer } from '../types';

interface InterviewState {
  currentSession: InterviewSession | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: InterviewState = {
  currentSession: null,
  isLoading: false,
  error: null,
};

const interviewSlice = createSlice({
  name: 'interview',
  initialState,
  reducers: {
    startInterview: (state: any, action: PayloadAction<{ candidateId: string; questions: Question[] }>) => {
      state.currentSession = {
        candidateId: action.payload.candidateId,
        questions: action.payload.questions,
        answers: [],
        currentQuestionIndex: 0,
        isActive: true,
        isPaused: false,
        startTime: new Date().toISOString(),
        timeRemaining: action.payload.questions[0]?.timeLimit || 0,
      };
    },
    submitAnswer: (state: any, action: PayloadAction<Answer>) => {
      if (state.currentSession) {
        state.currentSession.answers.push(action.payload);
        state.currentSession.currentQuestionIndex++;
        
        if (state.currentSession.currentQuestionIndex < state.currentSession.questions.length) {
          const nextQuestion = state.currentSession.questions[state.currentSession.currentQuestionIndex];
          state.currentSession.timeRemaining = nextQuestion.timeLimit;
        } else {
          state.currentSession.isActive = false;
          state.currentSession.endTime = new Date().toISOString();
        }
      }
    },
    updateTimer: (state: any, action: PayloadAction<number>) => {
      if (state.currentSession && state.currentSession.isActive) {
        state.currentSession.timeRemaining = action.payload;
      }
    },
    pauseInterview: (state: any) => {
      if (state.currentSession) {
        state.currentSession.isPaused = true;
      }
    },
    resumeInterview: (state: any) => {
      if (state.currentSession) {
        state.currentSession.isPaused = false;
      }
    },
    endInterview: (state: any) => {
      if (state.currentSession) {
        state.currentSession.isActive = false;
        state.currentSession.endTime = new Date().toISOString();
      }
    },
    clearSession: (state: any) => {
      state.currentSession = null;
    },
    setLoading: (state: any, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state: any, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  startInterview,
  submitAnswer,
  updateTimer,
  pauseInterview,
  resumeInterview,
  endInterview,
  clearSession,
  setLoading,
  setError,
} = interviewSlice.actions;

export default interviewSlice.reducer;
import { Question, Difficulty } from '../types';
import { generateMCQQuestion } from './aiService';

const MCQ_QUESTIONS = {
  easy: [
    {
      text: "Which React hook is used to manage component state?",
      category: "React Basics",
      type: 'mcq' as const,
      options: ["useState", "useEffect", "useContext", "useReducer"],
      correct: "useState"
    },
    {
      text: "What does JSX stand for?",
      category: "React Basics",
      type: 'mcq' as const,
      options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Extension"],
      correct: "JavaScript XML"
    }
  ]
};

const TEXT_QUESTIONS = {
  medium: [
    { text: "Explain React hooks and give examples of useState and useEffect.", category: "React Hooks", type: 'text' as const },
    { text: "What is the event loop in Node.js and how does it work?", category: "Node.js", type: 'text' as const },
  ],
  hard: [
    { text: "Design a scalable architecture for a real-time chat application using React and Node.js.", category: "System Design", type: 'text' as const },
    { text: "How would you optimize the performance of a React application?", category: "Performance", type: 'text' as const },
  ]
};

const TIME_LIMITS = {
  easy: 20,
  medium: 60,
  hard: 120
};

export const generateQuestions = (): Question[] => {
  const questions: Question[] = [];
  
  // Generate 2 easy MCQ, 2 medium text, 2 hard text questions
  const difficulties: Difficulty[] = ['easy', 'easy', 'medium', 'medium', 'hard', 'hard'];
  
  difficulties.forEach((difficulty, index) => {
    let selectedQuestion: any;
    
    if (difficulty === 'easy') {
      const pool = MCQ_QUESTIONS.easy;
      const randomIndex = Math.floor(Math.random() * pool.length);
      selectedQuestion = pool[randomIndex];
    } else {
      const pool = TEXT_QUESTIONS[difficulty];
      const randomIndex = Math.floor(Math.random() * pool.length);
      selectedQuestion = pool[randomIndex];
    }
    
    questions.push({
      id: `q_${index + 1}`,
      text: selectedQuestion.text,
      difficulty,
      timeLimit: TIME_LIMITS[difficulty],
      category: selectedQuestion.category,
      type: selectedQuestion.type,
      options: selectedQuestion.options,
      correct: selectedQuestion.correct
    });
  });
  
  return questions;
};

export const evaluateAnswer = async (question: Question, answer: string, timeSpent: number): Promise<{ score: number; feedback: string }> => {
  // Simple scoring logic - in real app, this would use AI API
  const answerLength = answer.trim().length;
  const timeRatio = timeSpent / question.timeLimit;
  
  let score = 0;
  let feedback = '';
  
  if (answerLength < 10) {
    score = 1;
    feedback = 'Answer is too brief. Try to provide more detailed explanations.';
  } else if (answerLength < 50) {
    score = 3;
    feedback = 'Good start, but could use more detail and examples.';
  } else if (answerLength < 150) {
    score = 6;
    feedback = 'Well-structured answer with good detail.';
  } else {
    score = 8;
    feedback = 'Comprehensive answer with excellent detail.';
  }
  
  // Adjust score based on time usage
  if (timeRatio > 0.9) {
    score = Math.max(1, score - 2);
    feedback += ' Consider managing time better.';
  }
  
  return { score: Math.min(10, score), feedback };
};
export const generateMCQQuestion = async (difficulty: 'easy' | 'medium' | 'hard'): Promise<any> => {
  // Mock AI service - in real app, call OpenAI/Gemini API
  const easyQuestions = [
    {
      question: "Which React hook is used to manage component state?",
      options: ["useState", "useEffect", "useContext", "useReducer"],
      correct: "useState"
    },
    {
      question: "What does JSX stand for?",
      options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Extension"],
      correct: "JavaScript XML"
    },
    {
      question: "Which method is used to create a new React component?",
      options: ["React.createComponent()", "React.Component", "function Component()", "class Component extends React.Component"],
      correct: "function Component()"
    },
    {
      question: "What is Node.js primarily used for?",
      options: ["Frontend development", "Server-side development", "Database management", "Mobile development"],
      correct: "Server-side development"
    }
  ];

  const mediumQuestions = [
    {
      question: "What is the purpose of useEffect hook in React?",
      options: ["Managing state", "Handling side effects", "Creating components", "Routing"],
      correct: "Handling side effects"
    },
    {
      question: "Which HTTP method is used to update existing data?",
      options: ["GET", "POST", "PUT", "DELETE"],
      correct: "PUT"
    }
  ];

  const hardQuestions = [
    {
      question: "What is the main advantage of Server-Side Rendering (SSR)?",
      options: ["Better SEO", "Faster client-side rendering", "Smaller bundle size", "Better security"],
      correct: "Better SEO"
    }
  ];

  const questionPool = difficulty === 'easy' ? easyQuestions : 
                      difficulty === 'medium' ? mediumQuestions : hardQuestions;
  
  return questionPool[Math.floor(Math.random() * questionPool.length)];
};
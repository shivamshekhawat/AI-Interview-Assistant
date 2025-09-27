import React, { useState } from 'react';

const QuestionGenerator: React.FC = () => {
    const [role, setRole] = useState('');
    const [difficulty, setDifficulty] = useState('easy');
    const [questions, setQuestions] = useState<string[]>([]);

    const generateQuestions = async () => {
        // Call to an API to generate questions based on role and difficulty
        const response = await fetch('/api/generate-questions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ role, difficulty }),
        });
        const data = await response.json();
        setQuestions(data.questions);
    };

    return (
        <div>
            <h2>Question Generator</h2>
            <div>
                <label>
                    Role:
                    <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    />
                </label>
            </div>
            <div>
                <label>
                    Difficulty:
                    <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                    >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>
                </label>
            </div>
            <button onClick={generateQuestions}>Generate Questions</button>
            <div>
                <h3>Generated Questions:</h3>
                <ul>
                    {questions.map((question, index) => (
                        <li key={index}>{question}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default QuestionGenerator;
import React, { useState, useEffect } from 'react';
import { Card, Input, Button, Progress, Typography, Space } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { submitAnswer, updateTimer, endInterview, clearSession } from '../../store/interviewSlice';
import { evaluateAnswer } from '../../services/questionGenerator';
import MCQQuestion from '../MCQQuestion/MCQQuestion';

const { TextArea } = Input;
const { Title, Text } = Typography;

const ChatTab: React.FC = () => {
  const dispatch = useDispatch();
  const { currentSession } = useSelector((state: RootState) => state.interview);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!currentSession?.isActive || currentSession.isPaused) return;

    const timer = setInterval(() => {
      if (currentSession.timeRemaining > 0) {
        dispatch(updateTimer(currentSession.timeRemaining - 1));
      } else {
        handleTimeUp();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [currentSession?.timeRemaining, currentSession?.isActive, currentSession?.isPaused]);

  const handleTimeUp = async () => {
    if (!currentSession) return;
    
    const currentQuestion = currentSession.questions[currentSession.currentQuestionIndex];
    const timeSpent = currentQuestion.timeLimit - currentSession.timeRemaining;
    
    const evaluation = await evaluateAnswer(currentQuestion, currentAnswer, timeSpent);
    
    dispatch(submitAnswer({
      questionId: currentQuestion.id,
      text: currentAnswer || 'No answer provided (time up)',
      timeSpent,
      score: evaluation.score,
      feedback: evaluation.feedback
    }));
    
    setCurrentAnswer('');
  };

  const handleSubmit = async () => {
    if (!currentSession || !currentAnswer.trim()) return;
    
    setIsSubmitting(true);
    const currentQuestion = currentSession.questions[currentSession.currentQuestionIndex];
    const timeSpent = currentQuestion.timeLimit - currentSession.timeRemaining;
    
    try {
      const evaluation = await evaluateAnswer(currentQuestion, currentAnswer, timeSpent);
      
      dispatch(submitAnswer({
        questionId: currentQuestion.id,
        text: currentAnswer,
        timeSpent,
        score: evaluation.score,
        feedback: evaluation.feedback
      }));
      
      setCurrentAnswer('');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!currentSession) {
    return (
      <div style={{ textAlign: 'center', padding: 50 }}>
        <Title level={3}>No active interview session</Title>
        <Text>Please upload your resume to start the interview.</Text>
      </div>
    );
  }

  if (!currentSession.isActive) {
    return (
      <div style={{ textAlign: 'center', padding: 50 }}>
        <Card>
          <Title level={3} style={{ color: '#52c41a', marginBottom: 16 }}>
            🎉 Interview Completed!
          </Title>
          <Text style={{ fontSize: 16, marginBottom: 20, display: 'block' }}>
            Thank you for completing the interview. Your responses have been recorded.
          </Text>
          <Button 
            type="primary" 
            size="large"
            onClick={() => {
              dispatch(clearSession());
              window.location.reload();
            }}
            className="restart-btn"
          >
            Start New Interview
          </Button>
        </Card>
      </div>
    );
  }

  const currentQuestion = currentSession.questions[currentSession.currentQuestionIndex];
  const progress = ((currentSession.currentQuestionIndex) / currentSession.questions.length) * 100;

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 20 }}>
      <Card style={{ marginBottom: 20 }}>
        <div style={{ textAlign: 'center' }}>
          <Text strong>
            Question {currentSession.currentQuestionIndex + 1} of {currentSession.questions.length}
          </Text>
          <Progress percent={progress} showInfo={false} style={{ marginTop: 8 }} />
          <span style={{
            background: currentQuestion.difficulty === 'easy' ? '#52c41a' : 
                       currentQuestion.difficulty === 'medium' ? '#faad14' : '#f5222d',
            color: 'white',
            padding: '2px 8px',
            borderRadius: 4,
            fontSize: 12,
            textTransform: 'uppercase',
            marginTop: 8,
            display: 'inline-block'
          }}>
            {currentQuestion.difficulty}
          </span>
        </div>
      </Card>

      {currentQuestion.type === 'mcq' ? (
        <MCQQuestion
          question={currentQuestion.text}
          options={currentQuestion.options || []}
          onSelect={(answer) => {
            setCurrentAnswer(answer);
            setTimeout(() => handleSubmit(), 500);
          }}
          timeRemaining={currentSession.timeRemaining}
          disabled={currentSession.isPaused}
        />
      ) : (
        <Card>
          <div style={{ marginBottom: 16 }}>
            <Title level={4} style={{ marginBottom: 8 }}>
              {currentQuestion.text}
            </Title>
            <Text type="secondary">
              Time: {Math.floor(currentSession.timeRemaining / 60)}:{(currentSession.timeRemaining % 60).toString().padStart(2, '0')}
            </Text>
          </div>

          <TextArea
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="Type your answer here..."
            rows={6}
            disabled={currentSession.isPaused}
            style={{ marginBottom: 16 }}
          />

          <Button
            type="primary"
            onClick={handleSubmit}
            loading={isSubmitting}
            disabled={!currentAnswer.trim() || currentSession.isPaused}
            block
          >
            Submit Answer
          </Button>
        </Card>
      )}
    </div>
  );
};

export default ChatTab;
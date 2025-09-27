import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { Button } from 'antd';
import { RootState } from '../store';
import { addCandidate, updateCandidate } from '../store/candidatesSlice';
import { startInterview, clearSession } from '../store/interviewSlice';
import { generateQuestions } from '../services/questionGenerator';
import ResumeUpload from '../components/ResumeUpload/ResumeUpload';
import ChatTab from '../components/ChatTab/ChatTab';
import WelcomeBackModal from '../components/WelcomeBackModal/WelcomeBackModal';
import { Candidate } from '../types';

const IntervieweeChat: React.FC = () => {
  const dispatch = useDispatch();
  const { currentSession } = useSelector((state: RootState) => state.interview);
  const { candidates } = useSelector((state: RootState) => state.candidates);
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);

  useEffect(() => {
    // Check for unfinished session on component mount
    if (currentSession && currentSession.isActive && !currentSession.isPaused) {
      setShowWelcomeBack(true);
    }
  }, []);

  useEffect(() => {
    // Update candidate when interview is completed
    if (currentSession && !currentSession.isActive && currentSession.endTime) {
      const candidate = candidates.find((c: any) => c.id === currentSession.candidateId);
      if (candidate) {
        const totalScore = currentSession.answers.reduce((sum: any, answer: any) => sum + answer.score, 0);
        const averageScore = Math.round((totalScore / currentSession.answers.length) * 10) / 10;
        
        const updatedCandidate: Candidate = {
          ...candidate,
          score: averageScore,
          status: 'completed',
          completedAt: currentSession.endTime,
          summary: generateSummary(currentSession.answers, averageScore)
        };
        
        dispatch(updateCandidate(updatedCandidate));
      }
    }
  }, [currentSession?.isActive, currentSession?.endTime]);

  const generateSummary = (answers: any[], score: number): string => {
    const performance = score >= 7 ? 'excellent' : score >= 5 ? 'good' : 'needs improvement';
    const avgTimePerQuestion = answers.reduce((sum, a) => sum + a.timeSpent, 0) / answers.length;
    const timeManagement = avgTimePerQuestion < 30 ? 'efficient' : 'could improve';
    
    return `Candidate demonstrated ${performance} technical knowledge with an overall score of ${score}/10. Time management was ${timeManagement}. ${answers.length} questions completed successfully.`;
  };

  const handleInfoExtracted = (info: any) => {
    const candidateId = uuidv4();
    const newCandidate: Candidate = {
      id: candidateId,
      name: info.name,
      email: info.email,
      phone: info.phone,
      resumeFile: info.resumeFile,
      score: 0,
      summary: '',
      status: 'in-progress',
      createdAt: new Date().toISOString()
    };

    dispatch(addCandidate(newCandidate));
    
    const questions = generateQuestions();
    dispatch(startInterview({ candidateId, questions }));
  };

  const handleRestart = () => {
    dispatch(clearSession());
    window.location.reload();
  };

  if (currentSession) {
    return (
      <>
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <Button onClick={handleRestart} style={{ marginTop: 10 }}>
            Start New Interview
          </Button>
        </div>
        <ChatTab />
        <WelcomeBackModal
          visible={showWelcomeBack}
          onClose={() => setShowWelcomeBack(false)}
        />
      </>
    );
  }

  return <ResumeUpload onInfoExtracted={handleInfoExtracted} />;
};

export default IntervieweeChat;
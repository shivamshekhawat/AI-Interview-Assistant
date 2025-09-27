import React from 'react';
import { Modal, Button, Typography, Space } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { resumeInterview, clearSession } from '../../store/interviewSlice';

const { Title, Text } = Typography;

interface WelcomeBackModalProps {
  visible: boolean;
  onClose: () => void;
}

const WelcomeBackModal: React.FC<WelcomeBackModalProps> = ({ visible, onClose }) => {
  const dispatch = useDispatch();
  const { currentSession } = useSelector((state: RootState) => state.interview);
  const { candidates } = useSelector((state: RootState) => state.candidates);

  const candidate = candidates.find((c: any) => c.id === currentSession?.candidateId);

  const handleResume = () => {
    dispatch(resumeInterview());
    onClose();
  };

  const handleStartNew = () => {
    dispatch(clearSession());
    onClose();
  };

  if (!currentSession || !candidate) return null;

  const currentQuestionNumber = currentSession.currentQuestionIndex + 1;
  const totalQuestions = currentSession.questions.length;

  return (
    <Modal
      title="Welcome Back!"
      open={visible}
      onCancel={onClose}
      footer={null}
      closable={false}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        <div>
          <Title level={4}>Resume Your Interview</Title>
          <Text>Hello {candidate.name}, you have an unfinished interview session.</Text>
        </div>

        <div>
          <Text strong>Progress: </Text>
          <Text>Question {currentQuestionNumber} of {totalQuestions}</Text>
        </div>

        <div>
          <Text strong>Time Remaining: </Text>
          <Text>
            {Math.floor(currentSession.timeRemaining / 60)}:
            {(currentSession.timeRemaining % 60).toString().padStart(2, '0')}
          </Text>
        </div>

        <Space style={{ width: '100%', justifyContent: 'center' }}>
          <Button type="primary" onClick={handleResume}>
            Resume Interview
          </Button>
          <Button onClick={handleStartNew}>
            Start New Interview
          </Button>
        </Space>
      </Space>
    </Modal>
  );
};

export default WelcomeBackModal;
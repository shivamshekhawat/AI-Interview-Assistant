import React, { useState } from 'react';
import { Card, Typography, Button, Space } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

interface MCQQuestionProps {
  question: string;
  options: string[];
  onSelect: (answer: string) => void;
  timeRemaining: number;
  disabled?: boolean;
}

const MCQQuestion: React.FC<MCQQuestionProps> = ({ 
  question, 
  options, 
  onSelect, 
  timeRemaining,
  disabled = false 
}) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    if (disabled) return;
    setSelected(option);
    onSelect(option);
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <Card>
        <div style={{ marginBottom: 20 }}>
          <Title level={4} style={{ marginBottom: 8 }}>
            {question}
          </Title>
          <Text type="secondary">
            Time: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
          </Text>
        </div>

        <div>
          {options.map((option, index) => (
            <Button
              key={index}
              onClick={() => handleSelect(option)}
              disabled={disabled}
              className={`mcq-option ${selected === option ? 'selected' : ''}`}
              block
            >
              {String.fromCharCode(65 + index)}. {option}
              {selected === option && <CheckCircleOutlined style={{ float: 'right' }} />}
            </Button>
          ))}
        </div>

        {selected && (
          <div style={{ 
            marginTop: 16,
            padding: 12,
            backgroundColor: '#f6ffed', 
            border: '1px solid #b7eb8f',
            borderRadius: 6
          }}>
            <Text style={{ color: '#52c41a' }}>
              ✅ Selected: <strong>{selected}</strong>
            </Text>
          </div>
        )}
      </Card>
    </div>
  );
};

export default MCQQuestion;
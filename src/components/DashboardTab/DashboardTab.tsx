import React, { useState } from 'react';
import { Table, Card, Input, Button, Modal, Typography, Space, Tag, Descriptions } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { selectCandidate } from '../../store/candidatesSlice';
import { Candidate } from '../../types';

const { Search } = Input;
const { Title, Text } = Typography;

const DashboardTab: React.FC = () => {
  const dispatch = useDispatch();
  const { candidates, selectedCandidate } = useSelector((state: RootState) => state.candidates);
  const { currentSession } = useSelector((state: RootState) => state.interview);
  const [searchText, setSearchText] = useState('');
  const [detailsVisible, setDetailsVisible] = useState(false);

  const filteredCandidates = candidates.filter((candidate: any) =>
    candidate.name.toLowerCase().includes(searchText.toLowerCase()) ||
    candidate.email.toLowerCase().includes(searchText.toLowerCase())
  );

  const sortedCandidates = [...filteredCandidates].sort((a, b) => b.score - a.score);

  const columns = [
    {
      title: 'Rank',
      key: 'rank',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
      render: (score: number) => (
        <Tag color={score >= 7 ? 'green' : score >= 5 ? 'orange' : 'red'}>
          {score}/10
        </Tag>
      ),
      sorter: (a: Candidate, b: Candidate) => b.score - a.score,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'completed' ? 'green' : status === 'in-progress' ? 'blue' : 'default'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (record: Candidate) => (
        <Button
          type="link"
          onClick={() => {
            dispatch(selectCandidate(record.id));
            setDetailsVisible(true);
          }}
        >
          View Details
        </Button>
      ),
    },
  ];

  const getSessionForCandidate = (candidateId: string) => {
    return currentSession?.candidateId === candidateId ? currentSession : null;
  };

  return (
    <div style={{ padding: 20 }}>
      <Card>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: 20
        }}>
          <Title level={3} style={{ margin: 0 }}>
            Candidate Dashboard
          </Title>
          <Search
            placeholder="Search candidates..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
          />
        </div>

        <Table
          columns={columns}
          dataSource={sortedCandidates}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title="Candidate Details"
        open={detailsVisible}
        onCancel={() => setDetailsVisible(false)}
        footer={null}
        width={800}
      >
        {selectedCandidate && (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            <Descriptions title="Personal Information" bordered>
              <Descriptions.Item label="Name">{selectedCandidate.name}</Descriptions.Item>
              <Descriptions.Item label="Email">{selectedCandidate.email}</Descriptions.Item>
              <Descriptions.Item label="Phone">{selectedCandidate.phone}</Descriptions.Item>
              <Descriptions.Item label="Score">
                <Tag color={selectedCandidate.score >= 7 ? 'green' : selectedCandidate.score >= 5 ? 'orange' : 'red'}>
                  {selectedCandidate.score}/10
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={selectedCandidate.status === 'completed' ? 'green' : selectedCandidate.status === 'in-progress' ? 'blue' : 'default'}>
                  {selectedCandidate.status.toUpperCase()}
                </Tag>
              </Descriptions.Item>
            </Descriptions>

            {selectedCandidate.summary && (
              <Card title="AI Summary" size="small">
                <Text>{selectedCandidate.summary}</Text>
              </Card>
            )}

            {(() => {
              const session = getSessionForCandidate(selectedCandidate.id);
              return session && session.answers.length > 0 ? (
                <Card title="Interview Responses" size="small">
                  {session.questions.map((question: any, index: any) => {
                    const answer = session.answers[index];
                    return answer ? (
                      <Card key={question.id} size="small" style={{ marginBottom: 16 }}>
                        <Space direction="vertical" style={{ width: '100%' }}>
                          <Text strong>Q{index + 1}: {question.text}</Text>
                          <Text>Answer: {answer.text}</Text>
                          <div>
                            <Tag color="blue">Score: {answer.score}/10</Tag>
                            <Tag color="orange">Time: {answer.timeSpent}s</Tag>
                          </div>
                          <Text type="secondary">Feedback: {answer.feedback}</Text>
                        </Space>
                      </Card>
                    ) : null;
                  })}
                </Card>
              ) : null;
            })()}
          </Space>
        )}
      </Modal>
    </div>
  );
};

export default DashboardTab;
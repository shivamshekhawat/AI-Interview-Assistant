import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout, Tabs, Spin } from 'antd';
import { UserOutlined, DashboardOutlined } from '@ant-design/icons';
import { store, persistor } from './store';
import IntervieweeChat from './pages/IntervieweeChat';
import InterviewerDashboard from './pages/InterviewerDashboard';
import './App.css';

const { Content } = Layout;

const App: React.FC = () => {
  const tabItems = [
    {
      key: 'interviewee',
      label: (
        <span>
          <UserOutlined />
          Interviewee
        </span>
      ),
      children: <IntervieweeChat />,
    },
    {
      key: 'interviewer',
      label: (
        <span>
          <DashboardOutlined />
          Interviewer Dashboard
        </span>
      ),
      children: <InterviewerDashboard />,
    },
  ];

  return (
    <Provider store={store}>
      <PersistGate loading={<Spin size="large" />} persistor={persistor}>
        <Router>
          <Layout style={{ minHeight: '100vh' }}>
            <Content>
              <div style={{ padding: '20px', maxWidth: 1200, margin: '0 auto' }}>
                <h1 style={{ textAlign: 'center' }}>AI Interview Assistant</h1>
                <Tabs
                  defaultActiveKey="interviewee"
                  items={tabItems}
                  centered
                  size="large"
                />
              </div>
            </Content>
          </Layout>
        </Router>
      </PersistGate>
    </Provider>
  );
};

export default App;
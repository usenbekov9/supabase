import React from 'react';
import { Layout, Typography, ConfigProvider } from 'antd';
import UserList from './components/UserList';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

const App = () => {
  return (
    <ConfigProvider theme={{ token: { borderRadius: 8 } }}>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ display: 'flex', alignItems: 'center', background: '#001529' }}>
          <Title level={3} style={{ color: 'white', margin: 0 }}>User Management System</Title>
        </Header>
        <Content style={{ padding: '24px 50px', background: '#f5f5f5' }}>
          <div style={{ background: '#fff', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <UserList />
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>Admin Panel ©2026 Created with React & Ant Design</Footer>
      </Layout>
    </ConfigProvider>
  );
};

export default App;
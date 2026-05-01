import React from 'react';
import LogInteractionForm from './components/LogInteractionForm';
import ChatInterface from './components/ChatInterface';

function App() {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>🏥 CRM — HCP Interaction Module</h1>
        <p style={styles.headerSub}>AI-First Customer Relationship Management</p>
      </div>
      <div style={styles.body}>
        <div style={styles.leftPanel}>
          <LogInteractionForm />
        </div>
        <div style={styles.rightPanel}>
          <ChatInterface />
        </div>
      </div>
    </div>
  );
}

export default App;

const styles = {
  page: { minHeight: '100vh', background: '#f5f7fa', fontFamily: 'Inter, sans-serif' },
  header: { background: '#4f46e5', color: '#fff', padding: '20px 32px' },
  headerTitle: { fontSize: '24px', fontWeight: '700' },
  headerSub: { fontSize: '14px', opacity: 0.8, marginTop: '4px' },
  body: { display: 'flex', gap: '24px', padding: '24px 32px', alignItems: 'flex-start' },
  leftPanel: { flex: 2 },
  rightPanel: { flex: 1, position: 'sticky', top: '24px' },
};


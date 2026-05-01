import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendChatMessage, addChatMessage } from '../features/interaction/interactionSlice';

const ChatInterface = () => {
  const dispatch = useDispatch();
  const { chatMessages, loading } = useSelector((state) => state.interaction);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    dispatch(addChatMessage({ role: 'user', content: input }));
    dispatch(sendChatMessage(input));
    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.headerIcon}>🤖</span>
        <div>
          <div style={styles.headerTitle}>AI Assistant</div>
          <div style={styles.headerSub}>Log interaction via chat</div>
        </div>
      </div>

      <div style={styles.chatBox}>
        {chatMessages.length === 0 && (
          <div style={styles.placeholder}>
            <p>Log interaction details here, e.g.,</p>
            <p style={styles.example}>"Met Dr. Smith, discussed Product X efficacy, positive sentiment, shared brochure"</p>
            <p>or ask for help.</p>
          </div>
        )}
        {chatMessages.map((msg, index) => (
          <div key={index} style={msg.role === 'user' ? styles.userMsg : styles.assistantMsg}>
            <div style={styles.msgRole}>{msg.role === 'user' ? '👤 You' : '🤖 AI'}</div>
            <div>{msg.content}</div>
          </div>
        ))}
        {loading && (
          <div style={styles.assistantMsg}>
            <div style={styles.msgRole}>🤖 AI</div>
            <div>Thinking...</div>
          </div>
        )}
      </div>

      <div style={styles.inputRow}>
        <input
          style={styles.input}
          placeholder="Describe interaction..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button style={styles.button} onClick={handleSend} disabled={loading}>
          Log
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;

const styles = {
  container: { background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', height: '100%' },
  header: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #eee' },
  headerIcon: { fontSize: '28px' },
  headerTitle: { fontWeight: '600', fontSize: '16px', color: '#1a1a2e' },
  headerSub: { fontSize: '12px', color: '#888' },
  chatBox: { flex: 1, overflowY: 'auto', marginBottom: '16px', minHeight: '400px', maxHeight: '500px' },
  placeholder: { color: '#888', fontSize: '14px', lineHeight: '1.8', padding: '20px', background: '#f9f9f9', borderRadius: '8px' },
  example: { fontStyle: 'italic', color: '#555', margin: '8px 0' },
  userMsg: { background: '#eff6ff', padding: '12px', borderRadius: '8px', marginBottom: '12px', fontSize: '14px' },
  assistantMsg: { background: '#f0fdf4', padding: '12px', borderRadius: '8px', marginBottom: '12px', fontSize: '14px' },
  msgRole: { fontWeight: '600', marginBottom: '4px', fontSize: '12px', color: '#555' },
  inputRow: { display: 'flex', gap: '8px' },
  input: { flex: 1, padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', fontFamily: 'Inter, sans-serif', outline: 'none' },
  button: { padding: '10px 20px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
};


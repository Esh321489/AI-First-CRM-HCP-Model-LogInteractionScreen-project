import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logInteraction, clearSuccess } from '../features/interaction/interactionSlice';

function LogInteractionForm() {
  const dispatch = useDispatch();
  const { loading, successMessage } = useSelector((state) => state.interaction);

  const [formData, setFormData] = useState({
    hcp_name: '',
    interaction_type: 'Meeting',
    date: '',
    time: '',
    attendees: '',
    topics_discussed: '',
    materials_shared: '',
    samples_distributed: '',
    sentiment: 'Neutral',
    outcomes: '',
    follow_up_actions: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(logInteraction(formData));
    setTimeout(() => dispatch(clearSuccess()), 3000);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Log HCP Interaction</h2>
      {successMessage && <div style={styles.success}>{successMessage}</div>}
      <form onSubmit={handleSubmit}>
        <div style={styles.field}>
          <label style={styles.label}>HCP Name *</label>
          <input
            style={styles.input}
            name="hcp_name"
            placeholder="Search or select HCP..."
            value={formData.hcp_name}
            onChange={handleChange}
            required
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Interaction Type</label>
          <select style={styles.input} name="interaction_type" value={formData.interaction_type} onChange={handleChange}>
            <option>Meeting</option>
            <option>Call</option>
            <option>Email</option>
            <option>Conference</option>
          </select>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Date</label>
          <input style={styles.input} type="date" name="date" value={formData.date} onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Time</label>
          <input style={styles.input} type="time" name="time" value={formData.time} onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Attendees</label>
          <input style={styles.input} name="attendees" placeholder="Enter names or search..." value={formData.attendees} onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Topics Discussed</label>
          <textarea style={styles.textarea} name="topics_discussed" placeholder="Enter key discussion points..." value={formData.topics_discussed} onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Materials Shared</label>
          <input style={styles.input} name="materials_shared" placeholder="Enter materials shared..." value={formData.materials_shared} onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Samples Distributed</label>
          <input style={styles.input} name="samples_distributed" placeholder="Enter samples distributed..." value={formData.samples_distributed} onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Sentiment</label>
          <div style={styles.sentimentRow}>
            {['Positive', 'Neutral', 'Negative'].map((s) => (
              <label key={s} style={styles.radioLabel}>
                <input type="radio" name="sentiment" value={s} checked={formData.sentiment === s} onChange={handleChange} />
                {' '}{s}
              </label>
            ))}
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Outcomes</label>
          <textarea style={styles.textarea} name="outcomes" placeholder="Key outcomes or agreements..." value={formData.outcomes} onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Follow-up Actions</label>
          <textarea style={styles.textarea} name="follow_up_actions" placeholder="Enter next steps or tasks..." value={formData.follow_up_actions} onChange={handleChange} />
        </div>

        <button style={styles.button} type="submit" disabled={loading}>
          {loading ? 'Logging...' : 'Log Interaction'}
        </button>
      </form>
    </div>
  );
}

export default LogInteractionForm;

const styles = {
  container: { background: '#fff', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
  title: { fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#1a1a2e' },
  field: { marginBottom: '16px', display: 'flex', flexDirection: 'column' },
  label: { fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#444' },
  input: { padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', outline: 'none', fontFamily: 'Inter, sans-serif' },
  textarea: { padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', minHeight: '80px', resize: 'vertical', fontFamily: 'Inter, sans-serif' },
  sentimentRow: { display: 'flex', gap: '20px', marginTop: '6px' },
  radioLabel: { fontSize: '14px', cursor: 'pointer' },
  button: { width: '100%', padding: '12px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginTop: '8px' },
  success: { background: '#d1fae5', color: '#065f46', padding: '10px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' },
};


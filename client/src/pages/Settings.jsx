import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user, token, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to save');
      updateUser(data.user);
      setMessage('Changes saved');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="settings-page">
      <h2 className="settings-title">Settings</h2>

      <section className="settings-section">
        <h3 className="settings-section-title">Profile</h3>
        <form className="settings-form" onSubmit={handleSave}>
          <div className="settings-field">
            <label className="settings-label">Name</label>
            <input
              className="settings-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="settings-field">
            <label className="settings-label">Email</label>
            <input
              className="settings-input"
              type="email"
              value={user?.email || ''}
              disabled
            />
          </div>
          {message && <div className="settings-success">{message}</div>}
          {error && <div className="settings-error">{error}</div>}
          <button className="settings-save" type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </form>
      </section>

      <section className="settings-section">
        <h3 className="settings-section-title">Appearance</h3>
        <div className="settings-row">
          <span>Theme</span>
          <span className="settings-static-value">Dark</span>
        </div>
      </section>

      <section className="settings-section">
        <h3 className="settings-section-title">AI</h3>
        <div className="settings-row">
          <span>AI Model</span>
          <span className="settings-static-value">Mistral (local)</span>
        </div>
      </section>
    </div>
  );
}
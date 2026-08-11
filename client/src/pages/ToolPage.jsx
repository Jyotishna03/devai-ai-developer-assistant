import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import CodeEditor from '../components/CodeEditor';

export default function ToolPage({ title, subtitle, endpoint, fields, resultLabel }) {
  const { token } = useAuth();
  const [values, setValues] = useState({ language: 'javascript' });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [usage, setUsage] = useState(null);

  const loadHistory = async () => {
    try {
      const res = await fetch(`http://localhost:5000${endpoint}/history`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setHistory(data.items || []);
    } catch (err) {
      // silent fail
    }
  };

  useEffect(() => {
    loadHistory();
  }, [endpoint]);

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult('');
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(values)
      });
      const data = await res.json();
      if (res.status === 429) {
        setError(data.message);
        setUsage({ used: data.used, limit: data.limit });
        return;
      }
      if (!res.ok) throw new Error(data.message || 'Request failed');
      setResult(data.result);
      if (data.usage) setUsage(data.usage);
      loadHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadPastItem = (item) => {
    setValues({ language: item.language || 'javascript', code: item.input, errorMessage: item.errorMessage });
    setResult(item.result);
  };

  return (
    <div className="tool-layout">
      <aside className="tool-history">
        <div className="tool-history-title">History</div>
        <div className="tool-history-list">
          {history.length === 0 && (
            <div className="chat-history-empty">No runs yet</div>
          )}
          {history.map((item) => (
            <button
              key={item._id}
              className="chat-history-item"
              onClick={() => loadPastItem(item)}
            >
              {(item.input || item.errorMessage || 'Untitled').slice(0, 40)}
            </button>
          ))}
        </div>
      </aside>

      <div className="tool-page">
        <div className="tool-header">
          <h2>{title}</h2>
          <p className="tool-subtitle">{subtitle}</p>
          {usage && (
            <div className="tool-usage">{usage.used} / {usage.limit} daily requests used</div>
          )}
        </div>

        <form className="tool-form" onSubmit={handleSubmit}>
          {fields.map((field) => (
            <div key={field.name} className="tool-field">
              {field.type !== 'code' && (
                <label className="tool-label">{field.label}</label>
              )}
              {field.type === 'code' ? (
                <CodeEditor
                  value={values[field.name] || ''}
                  onChange={(val) => handleChange(field.name, val)}
                  language={values.language}
                  onLanguageChange={(lang) => handleChange('language', lang)}
                  height={field.height || '320px'}
                />
              ) : field.type === 'textarea' ? (
                <textarea
                  className="tool-textarea"
                  rows={field.rows || 4}
                  placeholder={field.placeholder}
                  value={values[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                />
              ) : (
                <input
                  className="tool-input"
                  type="text"
                  placeholder={field.placeholder}
                  value={values[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                />
              )}
            </div>
          ))}
          <button className="tool-submit" type="submit" disabled={loading}>
            {loading ? 'Running…' : 'Run'}
          </button>
        </form>

        {error && <div className="tool-error">{error}</div>}

        {result && (
          <div className="tool-result">
            <div className="tool-result-label">{resultLabel}</div>
            <pre className="tool-result-content">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
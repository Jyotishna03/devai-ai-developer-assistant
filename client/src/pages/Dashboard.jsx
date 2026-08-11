import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const TYPE_LABELS = {
  review: 'Code Review',
  testgen: 'Test Gen',
  docsgen: 'Docs Gen',
  debug: 'Debugger'
};

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function Dashboard() {
  const { token, user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/dashboard/stats', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((json) => setData(json))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return <div className="dashboard-page"><div className="dashboard-loading">Loading dashboard…</div></div>;
  }

  const stats = data?.stats || { queries: 0, reviews: 0, tests: 0, docs: 0, debugs: 0 };
  const recentAnalyses = data?.recentAnalyses || [];
  const recentChats = data?.recentChats || [];

  const activity = [
    ...recentAnalyses.map((a) => ({
      id: a._id,
      label: TYPE_LABELS[a.type] || a.type,
      title: (a.input || a.errorMessage || 'Untitled').slice(0, 60),
      time: a.createdAt
    })),
    ...recentChats.map((c) => ({
      id: c._id,
      label: 'Chat',
      title: c.title,
      time: c.updatedAt
    }))
  ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 8);

  return (
    <div className="dashboard-page">
      <h2 className="dashboard-greeting">Welcome back, {user?.name?.split(' ')[0] || 'there'} 👋</h2>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-value">{stats.queries}</div>
          <div className="dashboard-stat-label">Queries</div>
        </div>
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-value">{stats.reviews}</div>
          <div className="dashboard-stat-label">Reviews</div>
        </div>
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-value">{stats.tests}</div>
          <div className="dashboard-stat-label">Tests</div>
        </div>
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-value">{stats.docs}</div>
          <div className="dashboard-stat-label">Docs</div>
        </div>
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-value">{stats.debugs}</div>
          <div className="dashboard-stat-label">Debugs</div>
        </div>
      </div>

      <div className="dashboard-activity">
        <h3 className="dashboard-section-title">Recent Activity</h3>
        {activity.length === 0 ? (
          <div className="dashboard-empty">
            No activity yet. <Link to="/chat">Start a chat</Link> to get going.
          </div>
        ) : (
          <div className="dashboard-activity-list">
            {activity.map((item) => (
              <div key={item.id} className="dashboard-activity-item">
                <span className="dashboard-activity-tag">{item.label}</span>
                <span className="dashboard-activity-title">{item.title}</span>
                <span className="dashboard-activity-time">{timeAgo(item.time)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
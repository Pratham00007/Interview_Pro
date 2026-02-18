import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { usersAPI, practiceAPI } from '../services/api';
import { User, Mail, Building, Award, TrendingUp, Edit } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    position: ''
  });

  const fetchProfile = async () => {
    try {
      const res = await usersAPI.getProfile();
      setFormData({
        name: res.data.name,
        company: res.data.company || '',
        position: res.data.position || ''
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await practiceAPI.getHistory();
      setHistory(res.data);
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  useEffect(() => {
    // Initial data fetch on component mount
    // eslint-disable-next-line
    fetchProfile();
    fetchHistory();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await usersAPI.updateProfile(formData);
      setEditing(false);
      fetchProfile();
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  const avgScore = history.length > 0
    ? (history.reduce((sum, session) => sum + session.score, 0) / history.length).toFixed(1)
    : 0;

  return (
    <div className="profile-page">
      <div className="container">
        <div 
          className="profile-header card"
        >
          <div className="profile-header-content">
            <img src={user?.avatar} alt={user?.name} className="profile-avatar" />
            <div className="profile-info">
              <h1>{user?.name}</h1>
              <p className="profile-email">
                <Mail size={16} />
                {user?.email}
              </p>
              {user?.company && (
                <p className="profile-company">
                  <Building size={16} />
                  {user.company} {user.position && `• ${user.position}`}
                </p>
              )}
            </div>
            <button className="btn btn-outline" onClick={() => setEditing(!editing)}>
              <Edit size={18} />
              Edit Profile
            </button>
          </div>
        </div>

        {editing && (
          <div 
            className="edit-profile-card card"
          >
            <h2>Edit Profile</h2>
            <form onSubmit={handleUpdateProfile}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <label>Company</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <label>Position</label>
                <input
                  type="text"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="form-control"
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Save Changes</button>
                <button type="button" className="btn btn-outline" onClick={() => setEditing(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="profile-content">
          <div 
            className="stats-card card"
          >
            <h2>Statistics</h2>
            <div className="stats-grid">
              <div className="stat-box">
                <Award className="stat-icon" />
                <div className="stat-value">{history.length}</div>
                <div className="stat-label">Practice Sessions</div>
              </div>
              <div className="stat-box">
                <TrendingUp className="stat-icon" />
                <div className="stat-value">{avgScore}%</div>
                <div className="stat-label">Avg Score</div>
              </div>
              <div className="stat-box">
                <Award className="stat-icon" />
                <div className="stat-value">{history.filter(h => h.passed).length}</div>
                <div className="stat-label">Rounds Passed</div>
              </div>
            </div>
          </div>

          <div 
            className="history-card card"
          >
            <h2>Practice History</h2>
            {history.length > 0 ? (
              <div className="history-list">
                {history.map((session) => (
                  <div key={session._id} className="history-item">
                    <div className="history-info">
                      <div className="history-company">{session.company.name}</div>
                      <div className="history-round">Round {session.roundNumber} - {session.roundType}</div>
                    </div>
                    <div className="history-stats">
                      <div className={`history-score ${session.passed ? 'passed' : 'failed'}`}>
                        {session.score.toFixed(0)}%
                      </div>
                      <div className="history-date">
                        {new Date(session.completedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-history">No practice history yet. Start practicing to see your progress!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import React, { useState, useEffect } from 'react';
import { adminAPI, questionsAPI } from '../services/api';
import { Users, Building2, FileText, MessageSquare, Plus, Trash2 } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [questionData, setQuestionData] = useState({
    title: '',
    description: '',
    type: 'coding',
    difficulty: 'medium',
    companies: [],
    externalLinks: [{ platform: 'leetcode', url: '' }]
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await adminAPI.getStats();
        setStats(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching stats:', error);
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    try {
      await questionsAPI.create(questionData);
      setShowQuestionForm(false);
      setQuestionData({
        title: '',
        description: '',
        type: 'coding',
        difficulty: 'medium',
        companies: [],
        externalLinks: [{ platform: 'leetcode', url: '' }]
      });
      alert('Question created successfully!');
    } catch (error) {
      console.error('Error creating question:', error);
      alert('Failed to create question');
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        <div 
          className="dashboard-header"
        >
          <h1>Admin Dashboard</h1>
          <p>Manage platform content and monitor statistics</p>
        </div>

        {stats && (
          <div className="stats-grid">
            <div 
              className="stat-card card"
            >
              <Users className="stat-icon" />
              <div className="stat-value">{stats.users}</div>
              <div className="stat-label">Total Users</div>
            </div>

            <div 
              className="stat-card card"
            >
              <Building2 className="stat-icon" />
              <div className="stat-value">{stats.companies}</div>
              <div className="stat-label">Companies</div>
            </div>

            <div 
              className="stat-card card"
            >
              <FileText className="stat-icon" />
              <div className="stat-value">{stats.questions}</div>
              <div className="stat-label">Questions</div>
            </div>

            <div 
              className="stat-card card"
            >
              <MessageSquare className="stat-icon" />
              <div className="stat-value">{stats.blogs}</div>
              <div className="stat-label">Success Stories</div>
            </div>
          </div>
        )}

        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={`tab-btn ${activeTab === 'questions' ? 'active' : ''}`}
            onClick={() => setActiveTab('questions')}
          >
            Questions
          </button>
          <button
            className={`tab-btn ${activeTab === 'companies' ? 'active' : ''}`}
            onClick={() => setActiveTab('companies')}
          >
            Companies
          </button>
        </div>

        <div 
          className="admin-content card"
        >
          {activeTab === 'overview' && (
            <div className="overview-content">
              <h2>Platform Overview</h2>
              <p>Monitor and manage all aspects of the Interview Pro platform.</p>
              <div className="quick-actions">
                <button className="btn btn-primary" onClick={() => setActiveTab('questions')}>
                  <Plus size={18} />
                  Add Question
                </button>
                <button className="btn btn-outline">
                  <Plus size={18} />
                  Add Company
                </button>
              </div>
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="questions-content">
              <div className="content-header">
                <h2>Manage Questions</h2>
                <button className="btn btn-primary" onClick={() => setShowQuestionForm(!showQuestionForm)}>
                  <Plus size={18} />
                  Add Question
                </button>
              </div>

              {showQuestionForm && (
                <form onSubmit={handleCreateQuestion} className="question-form">
                  <div className="form-group">
                    <label>Question Title *</label>
                    <input
                      type="text"
                      value={questionData.title}
                      onChange={(e) => setQuestionData({ ...questionData, title: e.target.value })}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Description *</label>
                    <textarea
                      value={questionData.description}
                      onChange={(e) => setQuestionData({ ...questionData, description: e.target.value })}
                      className="form-control"
                      rows={5}
                      required
                    ></textarea>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Type *</label>
                      <select
                        value={questionData.type}
                        onChange={(e) => setQuestionData({ ...questionData, type: e.target.value })}
                        className="form-control"
                      >
                        <option value="aptitude">Aptitude</option>
                        <option value="coding">Coding</option>
                        <option value="technical">Technical</option>
                        <option value="hr">HR</option>
                        <option value="system-design">System Design</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Difficulty *</label>
                      <select
                        value={questionData.difficulty}
                        onChange={(e) => setQuestionData({ ...questionData, difficulty: e.target.value })}
                        className="form-control"
                      >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>External Link (LeetCode/GeeksForGeeks)</label>
                    <input
                      type="url"
                      value={questionData.externalLinks[0].url}
                      onChange={(e) => setQuestionData({
                        ...questionData,
                        externalLinks: [{ ...questionData.externalLinks[0], url: e.target.value }]
                      })}
                      className="form-control"
                      placeholder="https://leetcode.com/problems/..."
                    />
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">Create Question</button>
                    <button type="button" className="btn btn-outline" onClick={() => setShowQuestionForm(false)}>
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="info-box">
                <h3>📝 Question Management</h3>
                <p>Add and manage interview questions for different companies. Include links to practice platforms like LeetCode and GeeksForGeeks.</p>
              </div>
            </div>
          )}

          {activeTab === 'companies' && (
            <div className="companies-content">
              <div className="content-header">
                <h2>Manage Companies</h2>
                <button className="btn btn-primary">
                  <Plus size={18} />
                  Add Company
                </button>
              </div>

              <div className="info-box">
                <h3>🏢 Company Management</h3>
                <p>Add new companies and manage their interview process details, rounds, and questions.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

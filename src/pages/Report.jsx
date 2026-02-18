import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { practiceAPI } from '../services/api';
import { CheckCircle, XCircle, TrendingUp, Target, Award, BarChart3, Download } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import './Report.css';

const Report = () => {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await practiceAPI.getSession(sessionId);
        setSession(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching report:', error);
        setLoading(false);
      }
    };
    fetchReport();
  }, [sessionId]);

  if (loading) {
    return <div className="loading">Generating report...</div>;
  }

  if (!session) {
    return <div className="loading">Report not found</div>;
  }

  const pieData = [
    { name: 'Correct', value: session.correctAnswers, color: '#10b981' },
    { name: 'Incorrect', value: session.totalQuestions - session.correctAnswers, color: '#ef4444' }
  ];

  const accuracy = ((session.correctAnswers / session.totalQuestions) * 100).toFixed(1);

  return (
    <div className="report-page">
      <div className="container">
        <div 
          className="report-header"
        >
          <div className="report-header-content">
            <div>
              <h1>Performance Report</h1>
              <p>{session.company.name} - Round {session.roundNumber}</p>
            </div>
            <div className="report-actions">
              <button className="btn btn-outline">
                <Download size={18} />
                Download PDF
              </button>
              <Link to="/companies" className="btn btn-primary">
                Practice More
              </Link>
            </div>
          </div>
        </div>

        <div className="report-grid">
          <div 
            className="report-card card"
          >
            <div className="report-card-header">
              <Award className="card-icon" size={30} />
              <h3>Overall Score</h3>
            </div>
            <div className="score-display">
              <div className={`score-circle ${session.passed ? 'passed' : 'failed'}`}>
                <span className="score-value">{session.score.toFixed(0)}%</span>
                <span className="score-label">{session.passed ? 'PASSED' : 'FAILED'}</span>
              </div>
            </div>
          </div>

          <div 
            className="report-card card"
          >
            <div className="report-card-header">
              <BarChart3 className="card-icon" size={30} />
              <h3>Performance Breakdown</h3>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  dataKey="value"
                  label={(entry) => `${entry.name}: ${entry.value}`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="stats-row">
              <div className="stat-item">
                <CheckCircle size={20} className="stat-icon success" />
                <span>{session.correctAnswers} Correct</span>
              </div>
              <div className="stat-item">
                <XCircle size={20} className="stat-icon error" />
                <span>{session.totalQuestions - session.correctAnswers} Incorrect</span>
              </div>
            </div>
          </div>

          <div 
            className="report-card card stats-card"
          >
            <div className="report-card-header">
              <Target className="card-icon" size={30} />
              <h3>Key Metrics</h3>
            </div>
            <div className="metrics-grid">
              <div className="metric-item">
                <div className="metric-label">Accuracy</div>
                <div className="metric-value">{accuracy}%</div>
              </div>
              <div className="metric-item">
                <div className="metric-label">Questions</div>
                <div className="metric-value">{session.totalQuestions}</div>
              </div>
              <div className="metric-item">
                <div className="metric-label">Time Taken</div>
                <div className="metric-value">
                  {session.timeTaken ? `${Math.floor(session.timeTaken / 60)}m` : 'N/A'}
                </div>
              </div>
              <div className="metric-item">
                <div className="metric-label">Status</div>
                <div className={`metric-value ${session.passed ? 'success' : 'error'}`}>
                  {session.passed ? 'Passed' : 'Failed'}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="feedback-section">
          {session.feedback?.strengths && session.feedback.strengths.length > 0 && (
            <div 
              className="feedback-card card"
            >
              <div className="feedback-header">
                <CheckCircle className="feedback-icon success" size={30} />
                <h3>Strengths</h3>
              </div>
              <ul className="feedback-list">
                {session.feedback.strengths.map((item, index) => (
                  <li key={index}>✅ {item}</li>
                ))}
              </ul>
            </div>
          )}

          {session.feedback?.weaknesses && session.feedback.weaknesses.length > 0 && (
            <div 
              className="feedback-card card"
            >
              <div className="feedback-header">
                <XCircle className="feedback-icon error" size={30} />
                <h3>Areas for Improvement</h3>
              </div>
              <ul className="feedback-list">
                {session.feedback.weaknesses.map((item, index) => (
                  <li key={index}>⚠️ {item}</li>
                ))}
              </ul>
            </div>
          )}

          {session.feedback?.recommendations && session.feedback.recommendations.length > 0 && (
            <div 
              className="feedback-card card"
            >
              <div className="feedback-header">
                <TrendingUp className="feedback-icon primary" size={30} />
                <h3>Recommendations</h3>
              </div>
              <ul className="feedback-list">
                {session.feedback.recommendations.map((item, index) => (
                  <li key={index}>💡 {item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div 
          className="cta-section"
        >
          <div className="cta-content card">
            <h2>Keep Practicing!</h2>
            <p>Continue improving your skills by practicing more rounds</p>
            <div className="cta-actions">
              <Link to={`/companies/${session.company._id}`} className="btn btn-primary btn-large">
                Practice Another Round
              </Link>
              <Link to="/companies" className="btn btn-outline btn-large">
                Choose Different Company
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;

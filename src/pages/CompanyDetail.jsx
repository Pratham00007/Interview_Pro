import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { companiesAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { MapPin, Users, Globe, Bookmark, Play, Clock, Target } from 'lucide-react';
import './CompanyDetail.css';

const CompanyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const res = await companiesAPI.getById(id);
        setCompany(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching company:', error);
        setLoading(false);
      }
    };
    fetchCompany();
  }, [id]);

  const handleStartRound = (roundNumber) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(`/practice/${id}/${roundNumber}`);
  };

  if (loading) {
    return <div className="loading">Loading company details...</div>;
  }

  if (!company) {
    return <div className="loading">Company not found</div>;
  }

  return (
    <div className="company-detail-page">
      <div className="container">
        <div 
          className="company-banner"
        >
          <div className="company-banner-content">
            <div className="company-logo-large">
              {company.logo ? (
                <img src={company.logo} alt={company.name} />
              ) : (
                company.name.charAt(0)
              )}
            </div>
            <div className="company-info">
              <h1 className="company-title">{company.name}</h1>
              <p className="company-industry">{company.industry}</p>
              <div className="company-meta-bar">
                <span className="meta-item">
                  <MapPin size={16} />
                  {company.headquarters}
                </span>
                <span className="meta-item">
                  <Users size={16} />
                  {company.employeeCount} employees
                </span>
                {company.website && (
                  <a href={company.website} target="_blank" rel="noopener noreferrer" className="meta-item">
                    <Globe size={16} />
                    Website
                  </a>
                )}
              </div>
            </div>
            <button className="btn btn-outline">
              <Bookmark size={18} />
              Save
            </button>
          </div>
        </div>

        <div className="company-content">
          <div 
            className="company-overview card"
          >
            <h2>About {company.name}</h2>
            <p>{company.description}</p>
            
            <div className="overview-stats">
              <div className="overview-stat">
                <div className="stat-label">Interview Rounds</div>
                <div className="stat-value">{company.interviewProcess?.totalRounds || 0}</div>
              </div>
              <div className="overview-stat">
                <div className="stat-label">Difficulty</div>
                <div className="stat-value">
                  <span className={`badge badge-${company.difficulty}`}>
                    {company.difficulty}
                  </span>
                </div>
              </div>
              <div className="overview-stat">
                <div className="stat-label">Avg. Salary</div>
                <div className="stat-value">{company.averageSalary || 'N/A'}</div>
              </div>
              <div className="overview-stat">
                <div className="stat-label">Hiring Status</div>
                <div className="stat-value hiring-status">{company.hiringStatus}</div>
              </div>
            </div>
          </div>

          <div 
            className="interview-rounds-section"
          >
            <h2 className="section-title">Interview Process ({company.interviewProcess?.totalRounds || 0} Rounds)</h2>
            <div className="rounds-grid">
              {company.interviewProcess?.rounds?.map((round, index) => (
                <div key={index} className="round-card card">
                  <div className="round-header">
                    <div className="round-number">Round {round.roundNumber}</div>
                    <span className={`badge badge-${round.difficulty}`}>
                      {round.difficulty}
                    </span>
                  </div>
                  
                  <h3 className="round-name">{round.roundName}</h3>
                  <p className="round-type">{round.roundType}</p>
                  <p className="round-description">{round.description}</p>

                  <div className="round-meta">
                    <div className="meta-item">
                      <Clock size={16} />
                      <span>{round.duration}</span>
                    </div>
                    <div className="meta-item">
                      <Target size={16} />
                      <span>{round.topics?.length || 0} Topics</span>
                    </div>
                  </div>

                  {round.topics && round.topics.length > 0 && (
                    <div className="round-topics">
                      {round.topics.slice(0, 3).map((topic, i) => (
                        <span key={i} className="topic-tag">{topic}</span>
                      ))}
                      {round.topics.length > 3 && (
                        <span className="topic-tag">+{round.topics.length - 3} more</span>
                      )}
                    </div>
                  )}

                  {round.tips && round.tips.length > 0 && (
                    <div className="round-tips">
                      <strong>💡 Tips:</strong>
                      <ul>
                        {round.tips.slice(0, 2).map((tip, i) => (
                          <li key={i}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <button 
                    className="btn btn-primary"
                    onClick={() => handleStartRound(round.roundNumber)}
                  >
                    <Play size={18} />
                    Start Practice
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetail;

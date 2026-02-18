import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { companiesAPI } from '../services/api';
import { Search, Building2, MapPin, Users, TrendingUp } from 'lucide-react';
import './Companies.css';

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const params = filter !== 'all' ? { difficulty: filter } : {};
        const res = await companiesAPI.getAll(params);
        setCompanies(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching companies:', error);
        setLoading(false);
      }
    };
    fetchCompanies();
  }, [filter]);

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading companies...</div>;
  }

  return (
    <div className="companies-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Choose Your Target Company</h1>
          <p className="page-subtitle">
            Select a company and start practicing interview rounds
          </p>
        </div>

        <div className="search-filter-bar">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'easy' ? 'active' : ''}`}
              onClick={() => setFilter('easy')}
            >
              Easy
            </button>
            <button
              className={`filter-btn ${filter === 'medium' ? 'active' : ''}`}
              onClick={() => setFilter('medium')}
            >
              Medium
            </button>
            <button
              className={`filter-btn ${filter === 'hard' ? 'active' : ''}`}
              onClick={() => setFilter('hard')}
            >
              Hard
            </button>
          </div>
        </div>

        <div className="companies-grid grid grid-3">
          {filteredCompanies.map((company) => (
            <div key={company._id}>
              <Link to={`/companies/${company._id}`} className="company-card-link">
                <div className="company-card card">
                  <div className="company-header">
                    <div className="company-logo-wrapper">
                      {company.logo ? (
                        <img src={company.logo} alt={company.name} className="company-logo-img" />
                      ) : (
                        <Building2 size={40} />
                      )}
                    </div>
                    <span className={`badge badge-${company.difficulty}`}>
                      {company.difficulty}
                    </span>
                  </div>

                  <h3 className="company-name">{company.name}</h3>
                  <p className="company-description">{company.description}</p>

                  <div className="company-meta">
                    <div className="meta-item">
                      <MapPin size={16} />
                      <span>{company.headquarters}</span>
                    </div>
                    <div className="meta-item">
                      <Users size={16} />
                      <span>{company.employeeCount}</span>
                    </div>
                  </div>

                  <div className="company-stats">
                    <div className="stat">
                      <div className="stat-value">{company.interviewProcess?.totalRounds || 0}</div>
                      <div className="stat-label">Rounds</div>
                    </div>
                    <div className="stat">
                      <div className="stat-value">{company.hiringStatus}</div>
                      <div className="stat-label">Status</div>
                    </div>
                  </div>

                  <div className="company-action">
                    <button className="btn btn-primary">
                      Start Preparation
                      <TrendingUp size={18} />
                    </button>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="no-results">
            <Building2 size={60} />
            <h3>No companies found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Companies;

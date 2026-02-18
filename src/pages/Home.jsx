import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Target, Award, TrendingUp, ArrowRight, Building2, BookOpen, Users } from 'lucide-react';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: <Target size={40} />,
      title: "Company-Specific Prep",
      description: "Tailored interview preparation for Google, Amazon, Microsoft & more"
    },
    {
      icon: <Award size={40} />,
      title: "Real Interview Rounds",
      description: "Practice actual interview rounds with real questions asked in companies"
    },
    {
      icon: <BookOpen size={40} />,
      title: "Success Stories",
      description: "Learn from employees who cracked the interviews at top companies"
    },
    {
      icon: <TrendingUp size={40} />,
      title: "Performance Reports",
      description: "Detailed analytics and personalized improvement recommendations"
    }
  ];

  const companies = [
    { name: "Google", logo: "🔍" },
    { name: "Amazon", logo: "📦" },
    { name: "Microsoft", logo: "🪟" },
    { name: "Apple", logo: "🍎" },
    { name: "Meta", logo: "👥" },
    { name: "Netflix", logo: "🎬" }
  ];

  const stats = [
    { number: "50+", label: "Top Companies" },
    { number: "10,000+", label: "Interview Questions" },
    { number: "15,000+", label: "Success Stories" },
    { number: "95%", label: "Success Rate" }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Crack Your Dream Job at
              <span className="gradient-text"> Top Tech Giants</span>
            </h1>
            <p className="hero-description">
              Master company-specific interview rounds with real questions, expert guidance, 
              and comprehensive preparation for Google, Amazon, Microsoft, and more.
            </p>
            <div className="hero-actions">
              <Link to="/companies" className="btn btn-primary btn-large">
                <Rocket size={20} />
                Start Practicing
                <ArrowRight size={20} />
              </Link>
              <Link to="/blogs" className="btn btn-outline btn-large">
                <BookOpen size={20} />
                Read Success Stories
              </Link>
            </div>
            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="hero-image">
            <div className="floating-card card-1">
              <Building2 size={30} className="card-icon" />
              <div className="card-text">
                <div className="card-title">Top Companies</div>
                <div className="card-value">50+ Partners</div>
              </div>
            </div>
            <div className="floating-card card-2">
              <Award size={30} className="card-icon" />
              <div className="card-text">
                <div className="card-title">Success Rate</div>
                <div className="card-value">95%</div>
              </div>
            </div>
            <div className="floating-card card-3">
              <Target size={30} className="card-icon" />
              <div className="card-text">
                <div className="card-title">Interview Rounds</div>
                <div className="card-value">360° Coverage</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="companies-section">
        <div className="container">
          <h2 className="section-title">Prepare for Top Companies</h2>
          <div className="companies-grid">
            {companies.map((company) => (
              <div key={company.name} className="company-card">
                <div className="company-logo">{company.logo}</div>
                <div className="company-name">{company.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose InterviewPro?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Choose Your Target Company</h3>
              <p>Select from 50+ top tech companies</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Practice Round by Round</h3>
              <p>Experience actual interview rounds</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Get Detailed Report</h3>
              <p>Receive personalized feedback & improvement areas</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Ace Your Interview?</h2>
            <p>Join thousands of successful candidates who landed their dream jobs</p>
            <Link to="/register" className="btn btn-primary btn-large">
              Get Started for Free
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

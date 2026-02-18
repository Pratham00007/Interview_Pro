import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { socialFeedAPI } from '../services/api';
import { Search, TrendingUp, ExternalLink, ThumbsUp } from 'lucide-react';
import './SocialFeed.css';

const SocialFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [platformFilter, setPlatformFilter] = useState('all');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const params = platformFilter !== 'all' ? { platform: platformFilter } : {};
        const res = await socialFeedAPI.getAll(params);
        setPosts(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching posts:', error);
        setLoading(false);
      }
    };
    fetchPosts();
  }, [platformFilter]);

  const getPlatformColor = (platform) => {
    const colors = {
      linkedin: '#0077b5',
      reddit: '#ff4500',
      quora: '#b92b27',
      glassdoor: '#0caa41',
      other: '#6366f1'
    };
    return colors[platform] || colors.other;
  };

  const getSentimentIcon = (sentiment) => {
    if (sentiment === 'positive') return '😊';
    if (sentiment === 'negative') return '😞';
    return '😐';
  };

  if (loading) {
    return <div className="loading">Loading community feed...</div>;
  }

  return (
    <div className="social-feed-page">
      <div className="container">
        <div 
          className="page-header"
        >
          <h1 className="page-title">Community Feed</h1>
          <p className="page-subtitle">
            Real experiences shared by employees and candidates across social platforms
          </p>
        </div>

        <div className="filter-bar">
          <div className="filter-group">
            <label>Platform:</label>
            <div className="filter-buttons">
              <button
                className={`filter-btn ${platformFilter === 'all' ? 'active' : ''}`}
                onClick={() => setPlatformFilter('all')}
              >
                All
              </button>
              <button
                className={`filter-btn ${platformFilter === 'linkedin' ? 'active' : ''}`}
                onClick={() => setPlatformFilter('linkedin')}
              >
                LinkedIn
              </button>
              <button
                className={`filter-btn ${platformFilter === 'reddit' ? 'active' : ''}`}
                onClick={() => setPlatformFilter('reddit')}
              >
                Reddit
              </button>
              <button
                className={`filter-btn ${platformFilter === 'quora' ? 'active' : ''}`}
                onClick={() => setPlatformFilter('quora')}
              >
                Quora
              </button>
              <button
                className={`filter-btn ${platformFilter === 'glassdoor' ? 'active' : ''}`}
                onClick={() => setPlatformFilter('glassdoor')}
              >
                Glassdoor
              </button>
            </div>
          </div>
        </div>

        <div className="posts-grid">
          {posts.map((post) => (
            <div
              key={post._id}
              className="post-card card"
            >
              <div className="post-header">
                <div className="post-author">
                  {post.author?.avatar && (
                    <img src={post.author.avatar} alt={post.author.name} className="post-avatar" />
                  )}
                  <div>
                    <div className="author-name">{post.author?.name || 'Anonymous'}</div>
                    <div className="post-company">{post.companyName}</div>
                  </div>
                </div>
                <span 
                  className="platform-badge"
                  style={{ backgroundColor: getPlatformColor(post.platform) }}
                >
                  {post.platform}
                </span>
              </div>

              <h3 className="post-title">{post.title}</h3>
              <p className="post-content">{post.content}</p>

              <div className="post-meta-row">
                <span className="badge badge-primary">{post.category}</span>
                <span className="sentiment">{getSentimentIcon(post.sentiment)} {post.sentiment}</span>
              </div>

              {post.tags && post.tags.length > 0 && (
                <div className="post-tags">
                  {post.tags.slice(0, 4).map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
              )}

              <div className="post-footer">
                <div className="post-stats">
                  <span className="stat-item">
                    <ThumbsUp size={16} />
                    {post.upvotes} upvotes
                  </span>
                  <span className="post-date">
                    {new Date(post.postedDate).toLocaleDateString()}
                  </span>
                </div>
                <a 
                  href={post.platformUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  View on {post.platform}
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="no-results">
            <TrendingUp size={60} />
            <h3>No posts found</h3>
            <p>Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialFeed;

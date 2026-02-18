import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogsAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { BookOpen, Search, Heart, MessageCircle, Eye, Plus } from 'lucide-react';
import './Blogs.css';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await blogsAPI.getAll();
        setBlogs(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching blogs:', error);
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading success stories...</div>;
  }

  return (
    <div className="blogs-page">
      <div className="container">
        <div 
          className="page-header"
        >
          <div>
            <h1 className="page-title">Success Stories</h1>
            <p className="page-subtitle">Learn from those who made it to their dream companies</p>
          </div>
          {isAuthenticated && (
            <Link to="/blogs/create" className="btn btn-primary">
              <Plus size={18} />
              Share Your Story
            </Link>
          )}
        </div>

        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search stories by company or title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="blogs-grid">
          {filteredBlogs.map((blog) => (
            <div
              key={blog._id}
            >
              <Link to={`/blogs/${blog._id}`} className="blog-card-link">
                <div className="blog-card card">
                  <div className="blog-header">
                    <div className="author-info">
                      <img src={blog.author.avatar} alt={blog.author.name} className="author-avatar" />
                      <div>
                        <div className="author-name">{blog.author.name}</div>
                        <div className="blog-company">{blog.companyName}</div>
                      </div>
                    </div>
                    {blog.featured && <span className="featured-badge">⭐ Featured</span>}
                  </div>

                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-excerpt">{blog.content.substring(0, 150)}...</p>

                  {blog.position && (
                    <div className="blog-position">
                      <strong>Position:</strong> {blog.position}
                    </div>
                  )}

                  {blog.tags && blog.tags.length > 0 && (
                    <div className="blog-tags">
                      {blog.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                  )}

                  <div className="blog-meta">
                    <span className="meta-item">
                      <Heart size={16} />
                      {blog.likes}
                    </span>
                    <span className="meta-item">
                      <MessageCircle size={16} />
                      {blog.comments?.length || 0}
                    </span>
                    <span className="meta-item">
                      <Eye size={16} />
                      {blog.views}
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="no-results">
            <BookOpen size={60} />
            <h3>No stories found</h3>
            <p>Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;

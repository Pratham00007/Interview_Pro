import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogsAPI } from '../services/api';
import { BookOpen, Send } from 'lucide-react';
import './CreateBlog.css';

const CreateBlog = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    companyName: '',
    position: '',
    experience: '',
    salary: '',
    tags: '',
    tips: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const blogData = {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
        tips: formData.tips.split('\n').filter(t => t.trim())
      };

      await blogsAPI.create(blogData);
      navigate('/blogs');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create blog');
      setLoading(false);
    }
  };

  return (
    <div className="create-blog-page">
      <div className="container">
        <div 
          className="create-blog-card card"
        >
          <div className="blog-header">
            <BookOpen size={40} className="blog-icon" />
            <h1>Share Your Success Story</h1>
            <p>Help others by sharing your interview experience</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="blog-form">
            <div className="form-group">
              <label>Story Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control"
                placeholder="e.g., How I cracked Google SDE-2 interview"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g., Google"
                  required
                />
              </div>

              <div className="form-group">
                <label>Position *</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g., Software Engineer"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Experience</label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g., 3 years"
                />
              </div>

              <div className="form-group">
                <label>Salary Package</label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g., $150,000"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Your Story *</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                className="form-control"
                placeholder="Share your complete interview experience, the rounds, questions you faced, how you prepared, etc."
                rows={12}
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label>Tips (One per line)</label>
              <textarea
                name="tips"
                value={formData.tips}
                onChange={handleChange}
                className="form-control"
                placeholder="Practice daily&#10;Focus on system design&#10;Mock interviews are crucial"
                rows={5}
              ></textarea>
            </div>

            <div className="form-group">
              <label>Tags (comma separated)</label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="form-control"
                placeholder="e.g., coding, system-design, behavioral"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-large" disabled={loading}>
              {loading ? 'Publishing...' : 'Publish Story'}
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateBlog;

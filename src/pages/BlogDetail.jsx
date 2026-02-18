import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogsAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { Heart, MessageCircle, Eye, ArrowLeft, Send } from 'lucide-react';
import './BlogDetail.css';

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  const [liked, setLiked] = useState(false);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await blogsAPI.getById(id);
        setBlog(res.data);
        if (user) {
          setLiked(res.data.likedBy.includes(user.id));
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching blog:', error);
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id, user]);

  const handleLike = async () => {
    if (!isAuthenticated) return;
    try {
      const res = await blogsAPI.like(id);
      setLiked(res.data.liked);
      setBlog({ ...blog, likes: res.data.likes });
    } catch (error) {
      console.error('Error liking blog:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!isAuthenticated || !comment.trim()) return;

    try {
      const res = await blogsAPI.comment(id, comment);
      setBlog({ ...blog, comments: res.data });
      setComment('');
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading story...</div>;
  }

  if (!blog) {
    return <div className="loading">Story not found</div>;
  }

  return (
    <div className="blog-detail-page">
      <div className="container">
        <Link to="/blogs" className="back-link">
          <ArrowLeft size={18} />
          Back to Stories
        </Link>

        <article 
          className="blog-content-card card"
        >
          <div className="blog-detail-header">
            <div className="author-section">
              <img src={blog.author.avatar} alt={blog.author.name} className="author-avatar-large" />
              <div>
                <h3 className="author-name">{blog.author.name}</h3>
                <p className="author-position">
                  {blog.position} at <span className="highlight">{blog.companyName}</span>
                </p>
                {blog.author.company && (
                  <p className="author-company">Currently at {blog.author.company}</p>
                )}
              </div>
            </div>

            <div className="blog-meta-stats">
              <div className="meta-stat">
                <Eye size={20} />
                <span>{blog.views} views</span>
              </div>
              <div className="date">
                {new Date(blog.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>

          <h1 className="blog-title-large">{blog.title}</h1>

          {(blog.experience || blog.salary) && (
            <div className="blog-info-row">
              {blog.experience && (
                <div className="info-item">
                  <strong>Experience:</strong> {blog.experience}
                </div>
              )}
              {blog.salary && (
                <div className="info-item">
                  <strong>Package:</strong> {blog.salary}
                </div>
              )}
            </div>
          )}

          <div className="blog-body">
            <p>{blog.content}</p>
          </div>

          {blog.tips && blog.tips.length > 0 && (
            <div className="tips-section">
              <h3>💡 Tips from the Author</h3>
              <ul>
                {blog.tips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {blog.tags && blog.tags.length > 0 && (
            <div className="blog-tags-section">
              {blog.tags.map((tag, i) => (
                <span key={i} className="tag">{tag}</span>
              ))}
            </div>
          )}

          <div className="blog-actions">
            <button 
              className={`action-btn ${liked ? 'liked' : ''}`}
              onClick={handleLike}
              disabled={!isAuthenticated}
            >
              <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
              <span>{blog.likes} Likes</span>
            </button>
            <div className="action-btn">
              <MessageCircle size={20} />
              <span>{blog.comments?.length || 0} Comments</span>
            </div>
          </div>
        </article>

        <div 
          className="comments-section card"
        >
          <h3>Comments ({blog.comments?.length || 0})</h3>

          {isAuthenticated ? (
            <form onSubmit={handleComment} className="comment-form">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="form-control"
                placeholder="Share your thoughts..."
                rows={3}
              ></textarea>
              <button type="submit" className="btn btn-primary" disabled={!comment.trim()}>
                <Send size={18} />
                Post Comment
              </button>
            </form>
          ) : (
            <p className="login-prompt">
              <Link to="/login">Login</Link> to post a comment
            </p>
          )}

          <div className="comments-list">
            {blog.comments && blog.comments.length > 0 ? (
              blog.comments.map((comment, index) => (
                <div key={index} className="comment-item">
                  <img src={comment.user.avatar} alt={comment.user.name} className="comment-avatar" />
                  <div className="comment-content">
                    <div className="comment-author">{comment.user.name}</div>
                    <p>{comment.text}</p>
                    <div className="comment-date">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-comments">No comments yet. Be the first to comment!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;

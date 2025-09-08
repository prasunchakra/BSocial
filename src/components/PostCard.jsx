import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  ExternalLink,
  MapPin,
  Briefcase,
  Calendar,
} from 'lucide-react';
import { likePost } from '../store/slices/postsSlice';

const PostCard = ({ post }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [showComments, setShowComments] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const handleLike = () => {
    dispatch(likePost(post.id));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Post by ${post.user.name}`,
        text: post.content,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      // Show toast notification
    }
  };

  const getPostTypeIcon = (type) => {
    switch (type) {
      case 'job':
        return <Briefcase size={16} />;
      case 'event':
        return <Calendar size={16} />;
      case 'location':
        return <MapPin size={16} />;
      default:
        return null;
    }
  };

  const getPostTypeColor = (type) => {
    switch (type) {
      case 'job':
        return '#3B82F6';
      case 'event':
        return '#10B981';
      case 'location':
        return '#F59E0B';
      default:
        return '#6B7280';
    }
  };

  return (
    <motion.article
      className="post-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      {/* Post Header */}
      <div className="post-header">
        <div className="post-user">
          <img
            src={post.user.avatar}
            alt={post.user.name}
            className="user-avatar"
          />
          <div className="user-info">
            <div className="user-name">
              <h4>{post.user.name}</h4>
              {post.user.isVerified && (
                <span className="verified-badge">✓</span>
              )}
            </div>
            <div className="post-meta">
              <span className="post-time">
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </span>
              {post.type !== 'post' && (
                <span
                  className="post-type"
                  style={{ color: getPostTypeColor(post.type) }}
                >
                  {getPostTypeIcon(post.type)}
                  {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="post-actions">
          <button
            className="action-button"
            onClick={() => setShowOptions(!showOptions)}
          >
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      {/* Post Content */}
      <div className="post-content">
        <p className="post-text">{post.content}</p>
        
        {post.image && (
          <div className="post-image-container">
            <img
              src={post.image}
              alt="Post content"
              className="post-image"
            />
          </div>
        )}
      </div>

      {/* Post Stats */}
      <div className="post-stats">
        <div className="stats-left">
          {post.likes > 0 && (
            <span className="likes-count">
              {post.likes} {post.likes === 1 ? 'like' : 'likes'}
            </span>
          )}
          {post.comments > 0 && (
            <span className="comments-count">
              {post.comments} {post.comments === 1 ? 'comment' : 'comments'}
            </span>
          )}
        </div>
        <div className="stats-right">
          {post.shares > 0 && (
            <span className="shares-count">
              {post.shares} {post.shares === 1 ? 'share' : 'shares'}
            </span>
          )}
        </div>
      </div>

      {/* Post Actions */}
      <div className="post-actions-bar">
        <button
          className={`action-button ${post.isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <Heart size={20} fill={post.isLiked ? 'currentColor' : 'none'} />
          <span>Like</span>
        </button>

        <button
          className="action-button"
          onClick={() => setShowComments(!showComments)}
        >
          <MessageCircle size={20} />
          <span>Comment</span>
        </button>

        <button className="action-button" onClick={handleShare}>
          <Share2 size={20} />
          <span>Share</span>
        </button>

        <button className="action-button">
          <Bookmark size={20} />
          <span>Save</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <motion.div
          className="comments-section"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="comment-input">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'}
              alt="Your avatar"
              className="comment-avatar"
            />
            <input
              type="text"
              placeholder="Write a comment..."
              className="comment-field"
            />
          </div>
          
          {/* Sample Comments */}
          <div className="comments-list">
            <div className="comment">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
                alt="Commenter"
                className="comment-avatar"
              />
              <div className="comment-content">
                <div className="comment-header">
                  <span className="comment-author">Jane Smith</span>
                  <span className="comment-time">2h ago</span>
                </div>
                <p className="comment-text">Great post! I totally agree with your perspective.</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Options Menu */}
      {showOptions && (
        <motion.div
          className="post-options"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <button className="option-item">
            <ExternalLink size={16} />
            Open in new tab
          </button>
          <button className="option-item">
            <Bookmark size={16} />
            Save post
          </button>
          <button className="option-item">
            <Share2 size={16} />
            Share post
          </button>
        </motion.div>
      )}
    </motion.article>
  );
};

export default PostCard;

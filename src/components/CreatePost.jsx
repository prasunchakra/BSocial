import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Image,
  Video,
  MapPin,
  Smile,
  Calendar,
  Briefcase,
  X,
  Plus,
} from 'lucide-react';
import { createPost } from '../store/slices/postsSlice';

const CreatePost = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isExpanded, setIsExpanded] = useState(false);
  const [content, setContent] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [postType, setPostType] = useState('post');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const postTypes = [
    { id: 'post', label: 'Post', icon: Plus },
    { id: 'job', label: 'Job', icon: Briefcase },
    { id: 'event', label: 'Event', icon: Calendar },
    { id: 'location', label: 'Location', icon: MapPin },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !selectedImage) return;

    setIsSubmitting(true);
    
    try {
      await dispatch(createPost({
        userId: user.id,
        user: {
          name: user.name,
          avatar: user.avatar,
          isVerified: user.isVerified,
        },
        content: content.trim(),
        image: selectedImage,
        type: postType,
      })).unwrap();

      // Reset form
      setContent('');
      setSelectedImage(null);
      setPostType('post');
      setIsExpanded(false);
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
  };

  return (
    <motion.div
      className="create-post"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <form onSubmit={handleSubmit} className="create-post-form">
        <div className="create-post-header">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'}
            alt={user?.name || 'User'}
            className="user-avatar"
          />
          <button
            type="button"
            className="post-input-trigger"
            onClick={() => setIsExpanded(true)}
          >
            What's on your mind?
          </button>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              className="create-post-content"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Post Type Selection */}
              <div className="post-type-selector">
                {postTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      className={`type-button ${postType === type.id ? 'active' : ''}`}
                      onClick={() => setPostType(type.id)}
                    >
                      <Icon size={16} />
                      {type.label}
                    </button>
                  );
                })}
              </div>

              {/* Content Input */}
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={`Share your ${postType}...`}
                className="post-content-input"
                rows={4}
                maxLength={500}
              />

              {/* Character Count */}
              <div className="character-count">
                {content.length}/500
              </div>

              {/* Image Preview */}
              {selectedImage && (
                <motion.div
                  className="image-preview"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <img src={selectedImage} alt="Preview" />
                  <button
                    type="button"
                    className="remove-image"
                    onClick={removeImage}
                  >
                    <X size={16} />
                  </button>
                </motion.div>
              )}

              {/* Action Buttons */}
              <div className="create-post-actions">
                <div className="media-options">
                  <label className="media-option">
                    <Image size={20} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      hidden
                    />
                    Photo
                  </label>
                  <button type="button" className="media-option">
                    <Video size={20} />
                    Video
                  </button>
                  <button type="button" className="media-option">
                    <MapPin size={20} />
                    Location
                  </button>
                  <button type="button" className="media-option">
                    <Smile size={20} />
                    Feeling
                  </button>
                </div>

                <div className="submit-actions">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => {
                      setIsExpanded(false);
                      setContent('');
                      setSelectedImage(null);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="submit-button"
                    disabled={(!content.trim() && !selectedImage) || isSubmitting}
                  >
                    {isSubmitting ? 'Posting...' : 'Post'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  );
};

export default CreatePost;

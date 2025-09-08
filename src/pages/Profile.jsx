import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import {
  MapPin,
  Globe,
  Calendar,
  Users,
  MessageCircle,
  MoreHorizontal,
  Edit,
  Share2,
  Bookmark,
  Heart,
  MessageSquare,
  Share,
} from 'lucide-react';
import { fetchUsers } from '../store/slices/usersSlice';
import { fetchPosts } from '../store/slices/postsSlice';
import PostCard from '../components/PostCard';

const Profile = () => {
  const dispatch = useDispatch();
  const { userId } = useParams();
  const { user: currentUser } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.users);
  const { posts } = useSelector((state) => state.posts);
  const [activeTab, setActiveTab] = useState('posts');
  const [isFollowing, setIsFollowing] = useState(false);

  const profileUser = userId ? users.find(u => u.id === userId) : currentUser;
  const userPosts = posts.filter(post => post.userId === profileUser?.id);

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchPosts());
  }, [dispatch]);

  useEffect(() => {
    if (profileUser && currentUser) {
      setIsFollowing(profileUser.isFollowing || false);
    }
  }, [profileUser, currentUser]);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    // Dispatch follow action here
  };

  const tabs = [
    { id: 'posts', label: 'Posts', count: userPosts.length },
    { id: 'about', label: 'About', count: null },
    { id: 'photos', label: 'Photos', count: userPosts.filter(p => p.image).length },
    { id: 'videos', label: 'Videos', count: 0 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  if (!profileUser) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <motion.div
      className="profile-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Profile Header */}
      <motion.div className="profile-header" variants={itemVariants}>
        <div className="profile-cover">
          <div className="cover-image">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=300&fit=crop"
              alt="Cover"
            />
          </div>
        </div>

        <div className="profile-info">
          <div className="profile-avatar">
            <img
              src={profileUser.avatar}
              alt={profileUser.name}
            />
            {profileUser.isVerified && (
              <span className="verified-badge">✓</span>
            )}
          </div>

          <div className="profile-details">
            <div className="profile-name">
              <h1>{profileUser.name}</h1>
              <div className="profile-actions">
                <button
                  className={`follow-button ${isFollowing ? 'following' : ''}`}
                  onClick={handleFollow}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
                <button className="message-button">
                  <MessageCircle size={16} />
                  Message
                </button>
                <button className="more-button">
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </div>

            <div className="profile-meta">
              <div className="meta-item">
                <MapPin size={16} />
                <span>{profileUser.location}</span>
              </div>
              {profileUser.website && (
                <div className="meta-item">
                  <Globe size={16} />
                  <a href={profileUser.website} target="_blank" rel="noopener noreferrer">
                    {profileUser.website}
                  </a>
                </div>
              )}
              <div className="meta-item">
                <Calendar size={16} />
                <span>Joined {formatDistanceToNow(new Date(profileUser.joinedDate), { addSuffix: true })}</span>
              </div>
            </div>

            <div className="profile-bio">
              <p>{profileUser.bio}</p>
            </div>

            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-number">{profileUser.followers}</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{profileUser.following}</span>
                <span className="stat-label">Following</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{profileUser.posts}</span>
                <span className="stat-label">Posts</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Profile Content */}
      <div className="profile-content">
        {/* Tabs */}
        <motion.div className="profile-tabs" variants={itemVariants}>
          <div className="tabs-container">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                {tab.count !== null && (
                  <span className="tab-count">{tab.count}</span>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          className="tab-content"
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'posts' && (
            <div className="posts-section">
              {userPosts.length > 0 ? (
                userPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">📝</div>
                  <h3>No posts yet</h3>
                  <p>When {profileUser.name} shares something, it will appear here.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="about-section">
              <div className="about-card">
                <h3>About</h3>
                <p>{profileUser.bio}</p>
              </div>

              <div className="about-card">
                <h3>Contact Information</h3>
                <div className="contact-info">
                  <div className="contact-item">
                    <MapPin size={16} />
                    <span>{profileUser.location}</span>
                  </div>
                  {profileUser.website && (
                    <div className="contact-item">
                      <Globe size={16} />
                      <a href={profileUser.website} target="_blank" rel="noopener noreferrer">
                        {profileUser.website}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div className="about-card">
                <h3>Stats</h3>
                <div className="stats-grid">
                  <div className="stat-card">
                    <Users size={24} />
                    <div>
                      <span className="stat-number">{profileUser.followers}</span>
                      <span className="stat-label">Followers</span>
                    </div>
                  </div>
                  <div className="stat-card">
                    <Users size={24} />
                    <div>
                      <span className="stat-number">{profileUser.following}</span>
                      <span className="stat-label">Following</span>
                    </div>
                  </div>
                  <div className="stat-card">
                    <MessageSquare size={24} />
                    <div>
                      <span className="stat-number">{profileUser.posts}</span>
                      <span className="stat-label">Posts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="photos-section">
              {userPosts.filter(p => p.image).length > 0 ? (
                <div className="photos-grid">
                  {userPosts
                    .filter(p => p.image)
                    .map((post) => (
                      <div key={post.id} className="photo-item">
                        <img src={post.image} alt="Post" />
                      </div>
                    ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">📷</div>
                  <h3>No photos yet</h3>
                  <p>When {profileUser.name} shares photos, they will appear here.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="videos-section">
              <div className="empty-state">
                <div className="empty-icon">🎥</div>
                <h3>No videos yet</h3>
                <p>When {profileUser.name} shares videos, they will appear here.</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Profile;

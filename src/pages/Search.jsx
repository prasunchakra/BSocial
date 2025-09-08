import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search as SearchIcon, User, Hash, Image, Video, FileText, Filter, X } from 'lucide-react';
import { searchUsers, clearSearchResults } from '../store/slices/usersSlice';

const Search = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { searchResults, loading } = useSelector((state) => state.users);
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeTab, setActiveTab] = useState('all');
  const [filters, setFilters] = useState({
    type: 'all',
    sort: 'relevance',
  });

  const tabs = [
    { id: 'all', label: 'All', icon: SearchIcon },
    { id: 'people', label: 'People', icon: User },
    { id: 'posts', label: 'Posts', icon: FileText },
    { id: 'hashtags', label: 'Hashtags', icon: Hash },
    { id: 'photos', label: 'Photos', icon: Image },
    { id: 'videos', label: 'Videos', icon: Video },
  ];

  const mockPosts = [
    {
      id: '1',
      user: {
        name: 'John Doe',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
      },
      content: 'Just shipped a new feature that I\'m really excited about! The team has been working hard on this for months. 🚀',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
      likes: 42,
      comments: 8,
      shares: 3,
      createdAt: '2024-01-15T10:30:00Z',
    },
    {
      id: '2',
      user: {
        name: 'Jane Smith',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        isVerified: false,
      },
      content: 'Design thinking workshop was amazing! Learned so much about user-centered design.',
      image: null,
      likes: 28,
      comments: 12,
      shares: 5,
      createdAt: '2024-01-15T08:15:00Z',
    },
  ];

  const mockHashtags = [
    { name: '#AI', posts: 12500, trend: 'up' },
    { name: '#WebDevelopment', posts: 8900, trend: 'up' },
    { name: '#Design', posts: 15600, trend: 'up' },
    { name: '#Tech', posts: 6700, trend: 'up' },
  ];

  useEffect(() => {
    if (query.trim()) {
      dispatch(searchUsers(query));
    } else {
      dispatch(clearSearchResults());
    }
  }, [query, dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query });
    }
  };

  const handleClearSearch = () => {
    setQuery('');
    setSearchParams({});
    dispatch(clearSearchResults());
  };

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
        duration: 0.3,
      },
    },
  };

  const renderSearchResults = () => {
    if (loading) {
      return (
        <div className="search-loading">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="search-skeleton">
              <div className="skeleton-avatar"></div>
              <div className="skeleton-content">
                <div className="skeleton-line"></div>
                <div className="skeleton-line short"></div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (!query.trim()) {
      return (
        <div className="search-empty">
          <div className="empty-icon">🔍</div>
          <h3>Search BSocial</h3>
          <p>Find people, posts, hashtags, and more</p>
        </div>
      );
    }

    switch (activeTab) {
      case 'people':
        return (
          <div className="search-results">
            {searchResults.map((user) => (
              <motion.div
                key={user.id}
                className="search-result-item user-result"
                variants={itemVariants}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="result-avatar"
                />
                <div className="result-content">
                  <h4>{user.name}</h4>
                  <p>{user.bio}</p>
                  <div className="result-meta">
                    <span>{user.followers} followers</span>
                    <span>{user.location}</span>
                  </div>
                </div>
                <button className="follow-button">
                  {user.isFollowing ? 'Following' : 'Follow'}
                </button>
              </motion.div>
            ))}
          </div>
        );

      case 'posts':
        return (
          <div className="search-results">
            {mockPosts.map((post) => (
              <motion.div
                key={post.id}
                className="search-result-item post-result"
                variants={itemVariants}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <div className="post-header">
                  <img
                    src={post.user.avatar}
                    alt={post.user.name}
                    className="post-avatar"
                  />
                  <div className="post-user-info">
                    <h4>{post.user.name}</h4>
                    <span>2h ago</span>
                  </div>
                </div>
                <div className="post-content">
                  <p>{post.content}</p>
                  {post.image && (
                    <img
                      src={post.image}
                      alt="Post"
                      className="post-image"
                    />
                  )}
                </div>
                <div className="post-stats">
                  <span>{post.likes} likes</span>
                  <span>{post.comments} comments</span>
                  <span>{post.shares} shares</span>
                </div>
              </motion.div>
            ))}
          </div>
        );

      case 'hashtags':
        return (
          <div className="search-results">
            {mockHashtags.map((hashtag) => (
              <motion.div
                key={hashtag.name}
                className="search-result-item hashtag-result"
                variants={itemVariants}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <div className="hashtag-icon">#</div>
                <div className="hashtag-content">
                  <h4>{hashtag.name}</h4>
                  <p>{hashtag.posts.toLocaleString()} posts</p>
                </div>
                <div className="hashtag-trend">
                  <span className="trend-up">↗</span>
                </div>
              </motion.div>
            ))}
          </div>
        );

      default:
        return (
          <div className="search-results">
            <div className="search-section">
              <h3>People</h3>
              {searchResults.slice(0, 3).map((user) => (
                <motion.div
                  key={user.id}
                  className="search-result-item user-result"
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="result-avatar"
                  />
                  <div className="result-content">
                    <h4>{user.name}</h4>
                    <p>{user.bio}</p>
                  </div>
                  <button className="follow-button">
                    {user.isFollowing ? 'Following' : 'Follow'}
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="search-section">
              <h3>Posts</h3>
              {mockPosts.slice(0, 2).map((post) => (
                <motion.div
                  key={post.id}
                  className="search-result-item post-result"
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="post-header">
                    <img
                      src={post.user.avatar}
                      alt={post.user.name}
                      className="post-avatar"
                    />
                    <div className="post-user-info">
                      <h4>{post.user.name}</h4>
                      <span>2h ago</span>
                    </div>
                  </div>
                  <div className="post-content">
                    <p>{post.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="search-page">
      <div className="search-container">
        {/* Search Header */}
        <motion.div
          className="search-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-input-container">
              <SearchIcon size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search BSocial..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-input"
              />
              {query && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={handleClearSearch}
                >
                  <X size={20} />
                </button>
              )}
            </div>
          </form>

          <div className="search-filters">
            <button className="filter-button">
              <Filter size={16} />
              Filters
            </button>
          </div>
        </motion.div>

        {/* Search Tabs */}
        <motion.div
          className="search-tabs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="tabs-container">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Search Results */}
        <motion.div
          className="search-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {renderSearchResults()}
        </motion.div>
      </div>
    </div>
  );
};

export default Search;

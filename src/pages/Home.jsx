import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';
import Stories from '../components/Stories';
import TrendingTopics from '../components/TrendingTopics';
import SuggestedConnections from '../components/SuggestedConnections';
import { fetchPosts } from '../store/slices/postsSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { posts, loading } = useSelector((state) => state.posts);
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState('forYou');

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const tabs = [
    { id: 'forYou', label: 'For You' },
    { id: 'following', label: 'Following' },
    { id: 'trending', label: 'Trending' },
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

  return (
    <div className="home-page">
      <div className="home-container">
        {/* Main Content */}
        <div className="main-feed">
          {/* Stories Section */}
          <motion.div
            className="stories-section"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <Stories />
          </motion.div>

          {/* Create Post */}
          <motion.div
            className="create-post-section"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <CreatePost />
          </motion.div>

          {/* Feed Tabs */}
          <motion.div
            className="feed-tabs"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="tabs-container">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Posts Feed */}
          <motion.div
            className="posts-feed"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {loading ? (
              <div className="loading-posts">
                {[...Array(3)].map((_, index) => (
                  <motion.div
                    key={index}
                    className="post-skeleton"
                    variants={itemVariants}
                  >
                    <div className="skeleton-header">
                      <div className="skeleton-avatar"></div>
                      <div className="skeleton-info">
                        <div className="skeleton-name"></div>
                        <div className="skeleton-time"></div>
                      </div>
                    </div>
                    <div className="skeleton-content">
                      <div className="skeleton-text"></div>
                      <div className="skeleton-text short"></div>
                    </div>
                    <div className="skeleton-actions">
                      <div className="skeleton-button"></div>
                      <div className="skeleton-button"></div>
                      <div className="skeleton-button"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              posts.map((post) => (
                <motion.div
                  key={post.id}
                  variants={itemVariants}
                  layout
                >
                  <PostCard post={post} />
                </motion.div>
              ))
            )}
          </motion.div>
        </div>

        {/* Right Sidebar */}
        <div className="right-sidebar">
          {/* Trending Topics */}
          <motion.div
            className="trending-section"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <TrendingTopics />
          </motion.div>

          {/* Suggested Connections */}
          <motion.div
            className="suggestions-section"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <SuggestedConnections />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;

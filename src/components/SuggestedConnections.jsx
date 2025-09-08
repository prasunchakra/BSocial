import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { UserPlus, X, MapPin, Briefcase } from 'lucide-react';
import { followUser } from '../store/slices/usersSlice';

const SuggestedConnections = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [suggestedUsers, setSuggestedUsers] = useState([
    {
      id: '1',
      name: 'Alex Chen',
      title: 'Senior Product Manager',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      mutualConnections: 12,
      isFollowing: false,
    },
    {
      id: '2',
      name: 'Maria Rodriguez',
      title: 'UX Designer',
      company: 'DesignStudio',
      location: 'New York, NY',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      mutualConnections: 8,
      isFollowing: false,
    },
    {
      id: '3',
      name: 'David Kim',
      title: 'Software Engineer',
      company: 'StartupXYZ',
      location: 'Seattle, WA',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      mutualConnections: 5,
      isFollowing: false,
    },
    {
      id: '4',
      name: 'Lisa Wang',
      title: 'Marketing Director',
      company: 'GrowthCo',
      location: 'Austin, TX',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      mutualConnections: 15,
      isFollowing: false,
    },
  ]);

  const handleFollow = async (userId) => {
    try {
      await dispatch(followUser(userId)).unwrap();
      
      // Update local state
      setSuggestedUsers(prev =>
        prev.map(user =>
          user.id === userId
            ? { ...user, isFollowing: !user.isFollowing }
            : user
        )
      );
    } catch (error) {
      console.error('Error following user:', error);
    }
  };

  const handleDismiss = (userId) => {
    setSuggestedUsers(prev => prev.filter(user => user.id !== userId));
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

  return (
    <motion.div
      className="suggested-connections"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="suggestions-header">
        <h3>Suggested for you</h3>
        <span className="suggestions-count">{suggestedUsers.length}</span>
      </div>

      <div className="suggestions-list">
        {suggestedUsers.map((suggestedUser) => (
          <motion.div
            key={suggestedUser.id}
            className="suggestion-item"
            variants={itemVariants}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="suggestion-content">
              <img
                src={suggestedUser.avatar}
                alt={suggestedUser.name}
                className="suggestion-avatar"
              />
              
              <div className="suggestion-info">
                <h4 className="suggestion-name">{suggestedUser.name}</h4>
                <p className="suggestion-title">{suggestedUser.title}</p>
                <p className="suggestion-company">{suggestedUser.company}</p>
                
                <div className="suggestion-meta">
                  <div className="meta-item">
                    <MapPin size={12} />
                    <span>{suggestedUser.location}</span>
                  </div>
                  <div className="meta-item">
                    <Briefcase size={12} />
                    <span>{suggestedUser.mutualConnections} mutual connections</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="suggestion-actions">
              <button
                className={`follow-button ${suggestedUser.isFollowing ? 'following' : ''}`}
                onClick={() => handleFollow(suggestedUser.id)}
              >
                <UserPlus size={16} />
                {suggestedUser.isFollowing ? 'Following' : 'Connect'}
              </button>
              
              <button
                className="dismiss-button"
                onClick={() => handleDismiss(suggestedUser.id)}
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="suggestions-footer">
        <button className="show-all-button">
          Show all suggestions
        </button>
      </div>
    </motion.div>
  );
};

export default SuggestedConnections;

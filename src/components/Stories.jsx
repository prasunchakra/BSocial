import { motion } from 'framer-motion';
import { Plus, Play } from 'lucide-react';

const Stories = () => {
  const stories = [
    {
      id: '1',
      user: {
        name: 'John Doe',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      },
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=600&fit=crop',
      isViewed: false,
    },
    {
      id: '2',
      user: {
        name: 'Jane Smith',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      },
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=600&fit=crop',
      isViewed: true,
    },
    {
      id: '3',
      user: {
        name: 'Mike Johnson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      },
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=600&fit=crop',
      isViewed: false,
    },
    {
      id: '4',
      user: {
        name: 'Sarah Wilson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      },
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=600&fit=crop',
      isViewed: true,
    },
    {
      id: '5',
      user: {
        name: 'Alex Brown',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      },
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=600&fit=crop',
      isViewed: false,
    },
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <div className="stories-container">
      <motion.div
        className="stories"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Add Story Button */}
        <motion.div
          className="story-item add-story"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="story-content">
            <div className="add-story-icon">
              <Plus size={24} />
            </div>
            <div className="story-overlay">
              <h4>Create Story</h4>
              <p>Share a moment</p>
            </div>
          </div>
        </motion.div>

        {/* Story Items */}
        {stories.map((story) => (
          <motion.div
            key={story.id}
            className={`story-item ${story.isViewed ? 'viewed' : ''}`}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="story-content">
              <img
                src={story.image}
                alt={`${story.user.name}'s story`}
                className="story-image"
              />
              <div className="story-overlay">
                <div className="story-user">
                  <img
                    src={story.user.avatar}
                    alt={story.user.name}
                    className="story-avatar"
                  />
                </div>
                <div className="story-info">
                  <h4>{story.user.name}</h4>
                </div>
              </div>
              {!story.isViewed && (
                <div className="story-ring">
                  <div className="ring-outer">
                    <div className="ring-inner"></div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Stories;

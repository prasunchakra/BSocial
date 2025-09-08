import { motion } from 'framer-motion';
import { TrendingUp, Hash, ArrowUpRight } from 'lucide-react';

const TrendingTopics = () => {
  const trendingTopics = [
    {
      id: '1',
      title: 'Artificial Intelligence',
      category: 'Technology',
      posts: 12500,
      trend: 'up',
      hashtag: '#AI',
    },
    {
      id: '2',
      title: 'Remote Work',
      category: 'Business',
      posts: 8900,
      trend: 'up',
      hashtag: '#RemoteWork',
    },
    {
      id: '3',
      title: 'Climate Change',
      category: 'Environment',
      posts: 15600,
      trend: 'up',
      hashtag: '#ClimateAction',
    },
    {
      id: '4',
      title: 'Web Development',
      category: 'Technology',
      posts: 6700,
      trend: 'up',
      hashtag: '#WebDev',
    },
    {
      id: '5',
      title: 'Mental Health',
      category: 'Health',
      posts: 11200,
      trend: 'up',
      hashtag: '#MentalHealth',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <motion.div
      className="trending-topics"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="trending-header">
        <h3>Trending Topics</h3>
        <TrendingUp size={20} className="trending-icon" />
      </div>

      <div className="trending-list">
        {trendingTopics.map((topic, index) => (
          <motion.div
            key={topic.id}
            className="trending-item"
            variants={itemVariants}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            <div className="trending-rank">
              <span className="rank-number">{index + 1}</span>
            </div>

            <div className="trending-content">
              <div className="trending-title">
                <h4>{topic.title}</h4>
                <span className="trending-hashtag">{topic.hashtag}</span>
              </div>
              
              <div className="trending-meta">
                <span className="trending-category">{topic.category}</span>
                <span className="trending-posts">
                  {formatNumber(topic.posts)} posts
                </span>
              </div>
            </div>

            <div className="trending-actions">
              <button className="trending-button">
                <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="trending-footer">
        <button className="show-more-button">
          Show more trends
        </button>
      </div>
    </motion.div>
  );
};

export default TrendingTopics;

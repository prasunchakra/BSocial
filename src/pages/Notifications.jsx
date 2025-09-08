import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import {
  Heart,
  MessageCircle,
  UserPlus,
  Share2,
  Bell,
  Check,
  X,
  MoreHorizontal,
} from 'lucide-react';
import { markNotificationAsRead, markAllNotificationsAsRead, removeNotification } from '../store/slices/uiSlice';

const Notifications = () => {
  const dispatch = useDispatch();
  const { notifications, unreadCount } = useSelector((state) => state.ui);
  const [filter, setFilter] = useState('all');

  const notificationTypes = {
    like: { icon: Heart, color: '#EF4444' },
    comment: { icon: MessageCircle, color: '#3B82F6' },
    follow: { icon: UserPlus, color: '#10B981' },
    share: { icon: Share2, color: '#F59E0B' },
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.isRead;
    return notification.type === filter;
  });

  const handleMarkAsRead = (notificationId) => {
    dispatch(markNotificationAsRead(notificationId));
  };

  const handleRemove = (notificationId) => {
    dispatch(removeNotification(notificationId));
  };

  const handleMarkAllAsRead = () => {
    dispatch(markAllNotificationsAsRead());
  };

  const getNotificationIcon = (type) => {
    const notificationType = notificationTypes[type];
    const Icon = notificationType?.icon || Bell;
    return <Icon size={20} style={{ color: notificationType?.color }} />;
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
    <div className="notifications-page">
      <div className="notifications-container">
        {/* Header */}
        <motion.div
          className="notifications-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <h1>Notifications</h1>
            <div className="header-actions">
              {unreadCount > 0 && (
                <button
                  className="mark-all-read-button"
                  onClick={handleMarkAllAsRead}
                >
                  <Check size={16} />
                  Mark all as read
                </button>
              )}
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="notification-filters">
            <button
              className={`filter-button ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-button ${filter === 'unread' ? 'active' : ''}`}
              onClick={() => setFilter('unread')}
            >
              Unread ({unreadCount})
            </button>
            <button
              className={`filter-button ${filter === 'like' ? 'active' : ''}`}
              onClick={() => setFilter('like')}
            >
              Likes
            </button>
            <button
              className={`filter-button ${filter === 'comment' ? 'active' : ''}`}
              onClick={() => setFilter('comment')}
            >
              Comments
            </button>
            <button
              className={`filter-button ${filter === 'follow' ? 'active' : ''}`}
              onClick={() => setFilter('follow')}
            >
              Follows
            </button>
          </div>
        </motion.div>

        {/* Notifications List */}
        <motion.div
          className="notifications-list"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <motion.div
                key={notification.id}
                className={`notification-item ${!notification.isRead ? 'unread' : ''}`}
                variants={itemVariants}
                whileHover={{ backgroundColor: 'var(--hover-bg)' }}
                transition={{ duration: 0.2 }}
              >
                <div className="notification-content">
                  <div className="notification-icon">
                    {getNotificationIcon(notification.type)}
                  </div>

                  <div className="notification-main">
                    <div className="notification-header">
                      <img
                        src={notification.user.avatar}
                        alt={notification.user.name}
                        className="notification-avatar"
                      />
                      <div className="notification-text">
                        <p>
                          <strong>{notification.user.name}</strong> {notification.message}
                        </p>
                        <span className="notification-time">
                          {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="notification-actions">
                    {!notification.isRead && (
                      <button
                        className="mark-read-button"
                        onClick={() => handleMarkAsRead(notification.id)}
                        title="Mark as read"
                      >
                        <Check size={16} />
                      </button>
                    )}
                    <button
                      className="remove-button"
                      onClick={() => handleRemove(notification.id)}
                      title="Remove notification"
                    >
                      <X size={16} />
                    </button>
                    <button className="more-button" title="More options">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </div>

                {!notification.isRead && (
                  <div className="unread-indicator"></div>
                )}
              </motion.div>
            ))
          ) : (
            <motion.div
              className="empty-notifications"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="empty-icon">🔔</div>
              <h3>No notifications</h3>
              <p>
                {filter === 'all'
                  ? "You're all caught up! No new notifications."
                  : `No ${filter} notifications found.`}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Notifications;

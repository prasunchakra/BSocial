import { useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  User,
  MessageCircle,
  Bell,
  Search,
  Users,
  Briefcase,
  Calendar,
  Bookmark,
  Settings,
  HelpCircle,
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  const { unreadCount } = useSelector((state) => state.ui);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/', exact: true },
    { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
    { id: 'messages', label: 'Messages', icon: MessageCircle, path: '/messages' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/notifications', badge: unreadCount },
    { id: 'search', label: 'Search', icon: Search, path: '/search' },
    { id: 'network', label: 'My Network', icon: Users, path: '/network' },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, path: '/jobs' },
    { id: 'events', label: 'Events', icon: Calendar, path: '/events' },
    { id: 'saved', label: 'Saved', icon: Bookmark, path: '/saved' },
  ];

  const bottomMenuItems = [
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
    { id: 'help', label: 'Help & Support', icon: HelpCircle, path: '/help' },
  ];

  const isActive = (item) => {
    if (item.exact) {
      return location.pathname === item.path;
    }
    return location.pathname.startsWith(item.path);
  };

  const handleItemClick = (path) => {
    navigate(path);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        {/* User Profile Section */}
        <div className="user-profile-section">
          <div className="user-profile">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'}
              alt={user?.name || 'User'}
              className="user-avatar"
            />
            <div className="user-details">
              <h3>{user?.name || 'User'}</h3>
              <p>{user?.followers || 0} followers</p>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="sidebar-nav">
          <ul className="nav-list">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);
              
              return (
                <li key={item.id} className="nav-item">
                  <motion.button
                    className={`nav-link ${active ? 'active' : ''}`}
                    onClick={() => handleItemClick(item.path)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="nav-link-content">
                      <Icon size={20} className="nav-icon" />
                      <span className="nav-label">{item.label}</span>
                      {item.badge && item.badge > 0 && (
                        <motion.span
                          className="nav-badge"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.badge}
                        </motion.span>
                      )}
                    </div>
                    {active && (
                      <motion.div
                        className="active-indicator"
                        layoutId="activeIndicator"
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Navigation */}
        <nav className="sidebar-nav bottom">
          <ul className="nav-list">
            {bottomMenuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);
              
              return (
                <li key={item.id} className="nav-item">
                  <motion.button
                    className={`nav-link ${active ? 'active' : ''}`}
                    onClick={() => handleItemClick(item.path)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="nav-link-content">
                      <Icon size={20} className="nav-icon" />
                      <span className="nav-label">{item.label}</span>
                    </div>
                    {active && (
                      <motion.div
                        className="active-indicator"
                        layoutId="activeIndicatorBottom"
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Quick Stats */}
        <div className="quick-stats">
          <div className="stat-item">
            <span className="stat-number">{user?.posts || 0}</span>
            <span className="stat-label">Posts</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{user?.following || 0}</span>
            <span className="stat-label">Following</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{user?.followers || 0}</span>
            <span className="stat-label">Followers</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

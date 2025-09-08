import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MoreVertical, Send, Smile, Paperclip } from 'lucide-react';

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState('');

  const conversations = [
    {
      id: '1',
      user: {
        name: 'Jane Smith',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        isOnline: true,
      },
      lastMessage: 'Hey! How are you doing?',
      lastMessageTime: '2m ago',
      unreadCount: 2,
    },
    {
      id: '2',
      user: {
        name: 'Mike Johnson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        isOnline: false,
      },
      lastMessage: 'Thanks for the recommendation!',
      lastMessageTime: '1h ago',
      unreadCount: 0,
    },
    {
      id: '3',
      user: {
        name: 'Sarah Wilson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        isOnline: true,
      },
      lastMessage: 'See you tomorrow!',
      lastMessageTime: '3h ago',
      unreadCount: 1,
    },
  ];

  const messages = selectedChat ? [
    {
      id: '1',
      senderId: '1',
      content: 'Hey! How are you doing?',
      timestamp: '2:30 PM',
      isOwn: false,
    },
    {
      id: '2',
      senderId: 'current',
      content: 'I\'m doing great! Thanks for asking. How about you?',
      timestamp: '2:32 PM',
      isOwn: true,
    },
    {
      id: '3',
      senderId: '1',
      content: 'Pretty good! Just working on some new projects.',
      timestamp: '2:35 PM',
      isOwn: false,
    },
  ] : [];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      // Handle send message
      setMessage('');
    }
  };

  return (
    <div className="messages-page">
      <div className="messages-container">
        {/* Conversations List */}
        <div className="conversations-sidebar">
          <div className="conversations-header">
            <h2>Messages</h2>
            <div className="conversations-actions">
              <button className="action-button">
                <Search size={20} />
              </button>
              <button className="action-button">
                <MoreVertical size={20} />
              </button>
            </div>
          </div>

          <div className="conversations-list">
            {conversations.map((conversation) => (
              <motion.div
                key={conversation.id}
                className={`conversation-item ${selectedChat === conversation.id ? 'active' : ''}`}
                onClick={() => setSelectedChat(conversation.id)}
                whileHover={{ backgroundColor: 'var(--hover-bg)' }}
                transition={{ duration: 0.2 }}
              >
                <div className="conversation-avatar">
                  <img
                    src={conversation.user.avatar}
                    alt={conversation.user.name}
                  />
                  {conversation.user.isOnline && (
                    <div className="online-indicator"></div>
                  )}
                </div>

                <div className="conversation-content">
                  <div className="conversation-header">
                    <h4>{conversation.user.name}</h4>
                    <span className="conversation-time">{conversation.lastMessageTime}</span>
                  </div>
                  <div className="conversation-preview">
                    <p>{conversation.lastMessage}</p>
                    {conversation.unreadCount > 0 && (
                      <span className="unread-badge">{conversation.unreadCount}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="chat-area">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="chat-header">
                <div className="chat-user">
                  <img
                    src={conversations.find(c => c.id === selectedChat)?.user.avatar}
                    alt="User"
                  />
                  <div>
                    <h3>{conversations.find(c => c.id === selectedChat)?.user.name}</h3>
                    <span className="online-status">Online</span>
                  </div>
                </div>
                <div className="chat-actions">
                  <button className="action-button">
                    <Search size={20} />
                  </button>
                  <button className="action-button">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="messages-list">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    className={`message ${message.isOwn ? 'own' : 'other'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="message-content">
                      <p>{message.content}</p>
                      <span className="message-time">{message.timestamp}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Message Input */}
              <form className="message-input" onSubmit={handleSendMessage}>
                <div className="input-container">
                  <button type="button" className="input-button">
                    <Paperclip size={20} />
                  </button>
                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="message-field"
                  />
                  <button type="button" className="input-button">
                    <Smile size={20} />
                  </button>
                  <button type="submit" className="send-button">
                    <Send size={20} />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="no-chat-selected">
              <div className="no-chat-content">
                <div className="no-chat-icon">💬</div>
                <h3>Select a conversation</h3>
                <p>Choose a conversation from the sidebar to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;

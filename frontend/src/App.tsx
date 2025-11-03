import React, { useState } from 'react';
import './App.css';
import { User, Bell, HelpCircle, Send, Plus, MessageSquare, Settings, LogOut, Mail, AlertTriangle, Phone, MessageCircle, Clock, Archive } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const sendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: inputValue }),
      });

      const data = await response.json();

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response || 'Sorry, I encountered an error.',
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I\'m currently unavailable. Please try again later.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const newChat = () => {
    setMessages([]);
  };

  return (
    <div className="fluent-app">
      {/* Header */}
      <header className="fluent-header">
        <div className="header-content">
          {/* Left - Brand */}
          <div className="brand-section">
            <div className="brand-icon">
              <MessageSquare size={24} className="text-white" />
            </div>
            <div className="brand-text">
              <h1 className="brand-title">DeloAI</h1>
              <p className="brand-subtitle">Enterprise IT Assistant</p>
            </div>
          </div>

          {/* Right - User Actions */}
          <div className="user-actions">
            <div className="action-button" onClick={() => setShowSupport(!showSupport)}>
              <HelpCircle size={20} />
              {showSupport && (
                <div className="dropdown-menu support-menu">
                  <div className="menu-header">Support & Feedback</div>
                  <div className="menu-item">
                    <Phone size={16} />
                    <span>Call IT Helpdesk</span>
                  </div>
                  <div className="menu-item">
                    <Mail size={16} />
                    <span>Email Support</span>
                  </div>
                  <div className="menu-item">
                    <MessageCircle size={16} />
                    <span>Live Chat</span>
                  </div>
                  <div className="menu-divider"></div>
                  <div className="menu-item">
                    <HelpCircle size={16} />
                    <span>Submit Feedback</span>
                  </div>
                </div>
              )}
            </div>
            
            <div className="action-button notification-btn" onClick={() => setShowNotifications(!showNotifications)}>
              <Bell size={20} />
              <div className="notification-badge">3</div>
              {showNotifications && (
                <div className="dropdown-menu notification-menu">
                  <div className="menu-header">Notifications</div>
                  <div className="notification-item">
                    <AlertTriangle size={16} className="text-orange-500" />
                    <div>
                      <div className="notification-title">System Maintenance</div>
                      <div className="notification-subtitle">Scheduled for tonight at 10 PM</div>
                    </div>
                  </div>
                  <div className="notification-item">
                    <MessageCircle size={16} className="text-blue-500" />
                    <div>
                      <div className="notification-title">New AI Features</div>
                      <div className="notification-subtitle">Enhanced document analysis available</div>
                    </div>
                  </div>
                  <div className="notification-item">
                    <Clock size={16} className="text-green-500" />
                    <div>
                      <div className="notification-title">Backup Completed</div>
                      <div className="notification-subtitle">Daily backup finished successfully</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="action-button user-btn" onClick={() => setShowUserMenu(!showUserMenu)}>
              <User size={20} />
              {showUserMenu && (
                <div className="dropdown-menu user-menu">
                  <div className="user-info">
                    <div className="user-avatar">
                      <User size={24} />
                    </div>
                    <div>
                      <div className="user-name">John Doe</div>
                      <div className="user-email">john.doe@company.com</div>
                    </div>
                  </div>
                  <div className="menu-divider"></div>
                  <div className="menu-item">
                    <User size={16} />
                    <span>Profile Settings</span>
                  </div>
                  <div className="menu-item">
                    <Settings size={16} />
                    <span>Preferences</span>
                  </div>
                  <div className="menu-divider"></div>
                  <div className="menu-item">
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="main-container">
        {/* Chat Container */}
        <div className="chat-container">
          {/* Chat Header with Controls */}
          <div className="chat-header">
            <div className="chat-title">
              <MessageSquare size={20} />
              <span>AI Assistant</span>
            </div>
            <div className="chat-controls">
              <button 
                className="control-btn" 
                onClick={() => setShowHistory(!showHistory)}
                title="Chat History"
              >
                <Archive size={16} />
              </button>
              <button 
                className="control-btn primary" 
                onClick={newChat}
                title="New Chat"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* History Sidebar */}
          {showHistory && (
            <div className="history-sidebar">
              <div className="history-header">Recent Conversations</div>
              <div className="history-list">
                <div className="history-item active">
                  <div className="history-title">IT Support Request</div>
                  <div className="history-time">2 minutes ago</div>
                </div>
                <div className="history-item">
                  <div className="history-title">Password Reset Guide</div>
                  <div className="history-time">1 hour ago</div>
                </div>
                <div className="history-item">
                  <div className="history-title">Software Installation</div>
                  <div className="history-time">Yesterday</div>
                </div>
                <div className="history-item">
                  <div className="history-title">Network Troubleshooting</div>
                  <div className="history-time">2 days ago</div>
                </div>
              </div>
            </div>
          )}

          {/* Messages Area */}
          <div className="messages-container">
            {messages.length === 0 ? (
              <div className="welcome-screen">
                <div className="welcome-icon">
                  <MessageSquare size={48} />
                </div>
                <h2 className="welcome-title">Welcome to DeloAI</h2>
                <p className="welcome-subtitle">Your intelligent IT assistant for company resources, support, and productivity tools</p>
                <div className="suggested-prompts">
                  <div className="prompt-card">How do I reset my password?</div>
                  <div className="prompt-card">Install Microsoft Office</div>
                  <div className="prompt-card">Network connectivity issues</div>
                  <div className="prompt-card">VPN setup instructions</div>
                </div>
              </div>
            ) : (
              <div className="messages-list">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`message ${message.sender === 'user' ? 'user-message' : 'ai-message'}`}
                  >
                    <div className="message-avatar">
                      {message.sender === 'user' ? (
                        <User size={20} />
                      ) : (
                        <MessageSquare size={20} />
                      )}
                    </div>
                    <div className="message-content">
                      <div className="message-text">{message.text}</div>
                      <div className="message-time">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="message ai-message">
                    <div className="message-avatar">
                      <MessageSquare size={20} />
                    </div>
                    <div className="message-content">
                      <div className="typing-indicator">
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                      </div>
                      <div className="message-text">DeloAI is thinking...</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="input-container">
            <div className="input-wrapper">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about IT support, company resources, or productivity tools..."
                className="message-input"
                rows={1}
                disabled={isLoading}
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="send-button"
                title="Send message"
              >
                <Send size={20} />
              </button>
            </div>
            <div className="input-footer">
              <span className="input-hint">DeloAI can make mistakes. Verify important information.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

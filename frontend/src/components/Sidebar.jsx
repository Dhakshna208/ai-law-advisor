/**
 * Sidebar Component
 * Shows chat history and new chat button
 */

import './Sidebar.css';

function Sidebar({ chatHistory, activeSessionId, onSelectChat, onNewChat, onDeleteChat }) {
    // Format date for display
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;

        // Less than 24 hours
        if (diff < 86400000) {
            return date.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit'
            });
        }

        // Less than 7 days
        if (diff < 604800000) {
            return date.toLocaleDateString('en-IN', {
                weekday: 'short'
            });
        }

        // Older
        return date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short'
        });
    };

    // Get category icon
    const getCategoryIcon = (category) => {
        const icons = {
            'Criminal Law': '🚔',
            'Civil Law': '📋',
            'Cyber Law': '💻',
            'Family Law': '👨‍👩‍👧',
            'Labour Law': '👷',
            'Consumer Law': '🛒',
            'Property Law': '🏠',
            'Constitutional Law': '📜',
            'Unknown': '❓'
        };
        return icons[category] || '❓';
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h2>⚖️ Law Advisor</h2>
                <button className="new-chat-btn" onClick={onNewChat}>
                    + New Query
                </button>
            </div>

            <div className="chat-list">
                {chatHistory.length === 0 ? (
                    <div className="empty-history">
                        <p>No chat history yet</p>
                        <p className="hint">Start a new query!</p>
                    </div>
                ) : (
                    chatHistory.map((chat) => (
                        <div
                            key={chat.sessionId}
                            className={`chat-item ${activeSessionId === chat.sessionId ? 'active' : ''}`}
                            onClick={() => onSelectChat(chat.sessionId)}
                        >
                            <div className="chat-item-header">
                                <span className="category-icon">
                                    {getCategoryIcon(chat.lawCategory)}
                                </span>
                                <span className="chat-title">
                                    {chat.title?.substring(0, 30) || 'Legal Query'}
                                </span>
                            </div>
                            <div className="chat-item-meta">
                                <span className="category-badge">{chat.lawCategory || 'Unknown'}</span>
                                <span className="chat-date">{formatDate(chat.updatedAt)}</span>
                            </div>
                            <button
                                className="delete-btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDeleteChat(chat.sessionId);
                                }}
                                title="Delete this chat"
                            >
                                🗑️
                            </button>
                        </div>
                    ))
                )}
            </div>

            <div className="sidebar-footer">
                <p>🇮🇳 Indian Law Only</p>
                <p className="version">v1.0.0</p>
            </div>
        </aside>
    );
}

export default Sidebar;

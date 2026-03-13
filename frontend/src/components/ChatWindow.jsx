/**
 * ChatWindow Component
 * Displays messages and input for the AI Law Advisor
 */

import { useState, useRef, useEffect } from 'react';
import './ChatWindow.css';

function ChatWindow({ messages, onSendMessage, isLoading }) {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onSendMessage(input);
            setInput('');
        }
    };

    // Format AI response with styling
    const formatMessage = (content) => {
        // Split by sections and add styling
        const sections = [
            'Law Category:',
            'Relevant Indian Law / Sections:',
            'Simple Explanation:',
            'Suggested Next Steps:',
            'Important Notes:',
            'Legal Disclaimer:'
        ];

        let formatted = content;
        sections.forEach(section => {
            formatted = formatted.replace(
                new RegExp(`(${section})`, 'gi'),
                `<strong class="section-title">${section}</strong>`
            );
        });

        return formatted;
    };

    return (
        <div className="chat-window">
            <div className="messages-container">
                {messages.length === 0 ? (
                    <div className="welcome-screen">
                        <div className="welcome-icon">⚖️</div>
                        <h2>Welcome to AI Law Advisor</h2>
                        <p>I am specialized in <strong>Indian Law</strong> only.</p>
                        <div className="categories">
                            <span className="category">Criminal Law</span>
                            <span className="category">Civil Law</span>
                            <span className="category">Cyber Law</span>
                            <span className="category">Family Law</span>
                            <span className="category">Labour Law</span>
                            <span className="category">Consumer Law</span>
                            <span className="category">Property Law</span>
                            <span className="category">Constitutional Law</span>
                        </div>
                        <p className="hint">Ask me about any legal query related to Indian laws...</p>
                        <div className="example-queries">
                            <p><strong>Example queries:</strong></p>
                            <ul>
                                <li>"What are the laws against online fraud in India?"</li>
                                <li>"How to file a consumer complaint?"</li>
                                <li>"What are my rights if my employer fires me without notice?"</li>
                            </ul>
                        </div>
                    </div>
                ) : (
                    messages.map((message, index) => (
                        <div
                            key={index}
                            className={`message ${message.role}`}
                        >
                            <div className="message-avatar">
                                {message.role === 'user' ? '👤' : '⚖️'}
                            </div>
                            <div className="message-content">
                                {message.role === 'assistant' ? (
                                    <div
                                        className="formatted-response"
                                        dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }}
                                    />
                                ) : (
                                    <p>{message.content}</p>
                                )}
                            </div>
                        </div>
                    ))
                )}

                {isLoading && (
                    <div className="message assistant loading">
                        <div className="message-avatar">⚖️</div>
                        <div className="message-content">
                            <div className="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <p className="loading-text">Analyzing your legal query...</p>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <form className="input-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Describe your legal issue or ask a question..."
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading || !input.trim()}>
                    {isLoading ? '...' : '➤'}
                </button>
            </form>

            <p className="disclaimer-footer">
                ⚠️ This AI provides general legal information only, not legal advice. Consult a qualified lawyer for your specific situation.
            </p>
        </div>
    );
}

export default ChatWindow;

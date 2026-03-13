/**
 * AI Law Advisor - Main App Component
 * React Frontend for Indian Law Advisor
 */

import { useState, useEffect } from 'react';
import ChatWindow from './components/ChatWindow';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  // Current active session ID
  const [sessionId, setSessionId] = useState(null);

  // Chat history list (for sidebar)
  const [chatHistory, setChatHistory] = useState([]);

  // Current chat messages
  const [messages, setMessages] = useState([]);

  // Loading state
  const [isLoading, setIsLoading] = useState(false);

  // API base URL
  const API_URL = 'http://localhost:5000/api';

  // Generate unique ID for new sessions
  const generateId = () => {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  };

  // Fetch chat history on mount
  useEffect(() => {
    fetchChatHistory();
  }, []);

  // Fetch all chat sessions
  const fetchChatHistory = async () => {
    try {
      const response = await fetch(`${API_URL}/chat/history`);
      const data = await response.json();
      setChatHistory(data);
    } catch (error) {
      console.error('Failed to fetch chat history:', error);
    }
  };

  // Load a specific chat session
  const loadChat = async (id) => {
    try {
      const response = await fetch(`${API_URL}/chat/${id}`);
      const data = await response.json();
      setSessionId(id);
      setMessages(data.messages || []);
    } catch (error) {
      console.error('Failed to load chat:', error);
    }
  };

  // Start a new chat
  const startNewChat = () => {
    setSessionId(generateId());
    setMessages([]);
  };

  // Send a message
  const sendMessage = async (userMessage) => {
    if (!userMessage.trim()) return;

    // Create new session if needed
    const currentSessionId = sessionId || generateId();
    if (!sessionId) setSessionId(currentSessionId);

    // Add user message to UI immediately
    const newUserMessage = { role: 'user', content: userMessage };
    setMessages(prev => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: currentSessionId,
          message: userMessage
        })
      });

      const data = await response.json();

      // Add AI response
      const aiMessage = { role: 'assistant', content: data.message };
      setMessages(prev => [...prev, aiMessage]);

      // Refresh chat history
      fetchChatHistory();

    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage = {
        role: 'assistant',
        content: '⚠️ Error: Could not connect to the server. Please make sure the backend is running.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete a chat
  const deleteChat = async (id) => {
    try {
      await fetch(`${API_URL}/chat/${id}`, { method: 'DELETE' });
      fetchChatHistory();
      if (sessionId === id) {
        startNewChat();
      }
    } catch (error) {
      console.error('Failed to delete chat:', error);
    }
  };

  return (
    <div className="app">
      <Sidebar
        chatHistory={chatHistory}
        activeSessionId={sessionId}
        onSelectChat={loadChat}
        onNewChat={startNewChat}
        onDeleteChat={deleteChat}
      />
      <main className="main-content">
        <header className="app-header">
          <div className="header-content">
            <span className="header-icon">⚖️</span>
            <h1>AI Law Advisor</h1>
            <span className="header-badge">Indian Law Specialist</span>
          </div>
        </header>
        <ChatWindow
          messages={messages}
          onSendMessage={sendMessage}
          isLoading={isLoading}
        />
      </main>
    </div>
  );
}

export default App;

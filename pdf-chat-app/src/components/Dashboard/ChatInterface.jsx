import React, { useState, useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import { chatWithPdf } from '../../services/documents';

const ChatInterface = ({ pdfId }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Start a new session when component mounts
    setSessionId(Date.now().toString());
  }, [pdfId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;
    
    // Add user message to chat
    const userMessage = {
      role: 'user',
      content: inputMessage,
      createdAt: new Date().toISOString(),
      sources: []
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setError('');
    
    try {
      const response = await chatWithPdf(pdfId, sessionId, inputMessage);
      
      // Add AI response to chat
      const aiMessage = {
        role: 'assistant',
        content: response.response,
        createdAt: new Date().toISOString(),
        sources: response.metadata || []
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      setError(err.message || 'Failed to get response. Please try again.');
      
      // Add error message to chat
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        createdAt: new Date().toISOString(),
        sources: []
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white rounded-lg shadow-md flex-1 flex flex-col">
        <div className="border-b border-gray-200 p-4">
          <h3 className="text-lg font-semibold">Chat with PDF</h3>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4" style={{ maxHeight: '500px' }}>
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500">
                <div className="mb-4 text-2xl">👋</div>
                <h3 className="text-lg font-medium mb-1">Start a conversation</h3>
                <p>Ask questions about your PDF document</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message, index) => (
                <ChatMessage key={index} message={message} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
        
        {error && (
          <div className="px-4 py-2 bg-red-50 text-red-700 text-sm">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4">
          <div className="flex">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask something about this PDF..."
              className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-r-lg hover:bg-primary-dark disabled:opacity-50"
              disabled={isLoading || !inputMessage.trim()}
            >
              {isLoading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
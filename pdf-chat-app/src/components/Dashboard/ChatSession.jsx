import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getChatSession } from '../../services/documents';
import ChatMessage from './ChatMessage';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
// import moment from 'moment';
import Pagination from '../Common/Pagination.jsx';
const ChatSession = () => {
  const { chatId } = useParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchChatSession = async () => {
      setLoading(true);
      setError('');
      
      try {
        const response = await getChatSession(chatId, currentPage);
        setSession(response.data);
        setTotalPages(response.meta.totalPages);
      } catch (err) {
        setError(err.message || 'Failed to fetch chat session');
      } finally {
        setLoading(false);
      }
    };
    
    if (chatId) {
      fetchChatSession();
    }
  }, [chatId, currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 p-4 rounded-lg">
        <p className="text-red-700">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-2 btn btn-outline btn-sm"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-medium mb-2">Session not found</h3>
        <p className="text-gray-600">The chat session you requested does not exist</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center">
        <Link to="/dashboard" className="btn btn-outline btn-sm mr-4">
          <FaArrowLeft className="mr-2" />
          Back to Dashboard
        </Link>
        <h3 className="text-lg font-medium">Chat Session</h3>
      </div>
      
      {session.memorySummary && (
        <div className="bg-blue-50 p-4 rounded-lg mb-6">
          <h4 className="font-medium text-blue-800 mb-2">Memory Summary</h4>
          <p className="text-blue-700">{session.memorySummary}</p>
        </div>
      )}
      
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="space-y-4">
          {session.messages.map((message, index) => (
            <ChatMessage key={index} message={message} />
          ))}
        </div>
      </div>
      
      {totalPages > 1 && (
        <div className="mt-8">
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
};

export default ChatSession;
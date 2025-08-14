import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getChatHistory } from '../../services/documents';
import moment from 'moment';
import { FaComments, FaClock, FaHistory } from 'react-icons/fa';
import Pagination from '../Common/Pagination';

const ChatHistory = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchChatHistory = async () => {
      setLoading(true);
      setError('');
      
      try {
        const response = await getChatHistory(currentPage);
        setSessions(response.data);
        setTotalPages(response.meta.totalPages);
      } catch (err) {
        setError(err.message || 'Failed to fetch chat history');
      } finally {
        setLoading(false);
      }
    };
    
    fetchChatHistory();
  }, [currentPage]);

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

  if (sessions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">💬</div>
        <h3 className="text-xl font-medium mb-2">No chat history yet</h3>
        <p className="text-gray-600">Start a conversation with your PDF documents</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center">
        <FaHistory className="text-gray-500 mr-2" />
        <h3 className="text-lg font-medium">Your Chat Sessions</h3>
      </div>
      
      <div className="space-y-4">
        {sessions.map((session) => (
          <Link 
            to={`/chat/${session.sessionId}`}
            key={session.sessionId}
            className="block border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-800 mb-1">
                  Session {session.sessionId.slice(0, 8)}...
                </h4>
                
                <div className="flex items-center text-sm text-gray-500">
                  <FaComments className="mr-2" />
                  <span>{session.messageCount} messages</span>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-sm text-gray-500 flex items-center">
                  <FaClock className="mr-1" />
                  <span>{moment(session.lastActiveAt).fromNow()}</span>
                </div>
                
                {session.lastMessagePreview && (
                  <div className="text-xs text-gray-500 mt-1 truncate max-w-xs">
                    {session.lastMessagePreview.content}
                  </div>
                )}
              </div>
            </div>
          </Link>
        ))}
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

export default ChatHistory;
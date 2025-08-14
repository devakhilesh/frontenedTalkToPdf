import React from 'react';
import { useParams } from 'react-router-dom';
import ChatInterface from '../components/Dashboard/ChatInterface';
import { useAuth } from '../context/AuthContext';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ChatPage = () => {
  const { pdfId } = useParams();
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please login to access this page</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container py-8">
        <div className="mb-6">
          <Link to="/dashboard" className="btn btn-outline">
            <FaArrowLeft className="mr-2" />
            Back to Dashboard
          </Link>
        </div>
        
        <h1 className="text-2xl font-bold mb-6">Chat with Document</h1>
        
        <div className="bg-white rounded-xl shadow-md p-6">
          <ChatInterface pdfId={pdfId} />
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
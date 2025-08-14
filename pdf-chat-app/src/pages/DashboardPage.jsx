import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import DocumentList from '../components/Dashboard/DocumentList';
import UploadButton from '../components/Dashboard/UploadButton';
import ChatHistory from '../components/Dashboard/ChatHistory';
import { FaFilePdf, FaComments, FaUpload, FaSearch } from 'react-icons/fa';
import './DashboardPage.css';

const DashboardPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('documents');
  const [searchTerm, setSearchTerm] = useState('');

  if (!user) {
    return (
      <div className="dashboard-login">
        <div className="login-container">
          <div className="login-card">
            <h2>Authentication Required</h2>
            <p>Please login to access your dashboard</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-wrapper">
      {/* Main Content */}
      <div className="dashboard-main">
        <div className="dashboard-container">
          {/* Welcome Section */}
          <div className="welcome-section">
            <div className="welcome-content">
              <h2 className="welcome-title">Welcome back, {user.name}!</h2>
              <p className="welcome-subtitle">Manage your documents and chat sessions</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="nav-tabs">
            <div className="tabs-container">
              <button
                onClick={() => setActiveTab('documents')}
                className={`tab-button ${activeTab === 'documents' ? 'tab-active' : ''}`}
              >
                <FaFilePdf className="tab-icon" />
                <span>My Documents</span>
              </button>
              
              <button
                onClick={() => setActiveTab('chats')}
                className={`tab-button ${activeTab === 'chats' ? 'tab-active' : ''}`}
              >
                <FaComments className="tab-icon" />
                <span>Chat History</span>
              </button>
            </div>
          </div>

          {/* Action Bar */}
          <div className="action-bar">
            <div className="action-left">
              {activeTab === 'documents' && (
                <div className="upload-section">
                  <UploadButton 
                    onUploadSuccess={() => {
                      setActiveTab('documents');
                      window.location.reload();
                    }} 
                  />
                </div>
              )}
            </div>
            
            <div className="action-right">
              <div className="search-container">
                <div className="search-input-wrapper">
                  <FaSearch className="search-icon" />
                  <input
                    type="text"
                    placeholder={`Search ${activeTab === 'documents' ? 'documents' : 'conversations'}...`}
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="content-section">
            <div className="content-wrapper">
              {activeTab === 'documents' ? (
                <DocumentList searchTerm={searchTerm} />
              ) : (
                <ChatHistory searchTerm={searchTerm} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
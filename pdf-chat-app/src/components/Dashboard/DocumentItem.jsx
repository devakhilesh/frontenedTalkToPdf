import React from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import { FaFilePdf, FaClock, FaFileAlt } from 'react-icons/fa';
import './DocumentItem.css';

const DocumentItem = ({ document }) => {
  return (
    <div className="document-item">
      <div className="document-icon">
        <FaFilePdf className="text-accent" />
      </div>
      
      <div className="document-info">
        <h3 className="document-title">{document.filename}</h3>
        
        <div className="document-meta">
          <div className="meta-item">
            <FaClock className="mr-1" />
            <span>{moment(document.createdAt).format('MMM D, YYYY')}</span>
          </div>
          <div className="meta-item">
            <FaFileAlt className="mr-1" />
            <span>{(document.size / 1024).toFixed(1)} KB</span>
          </div>
        </div>
      </div>
      
      <div className="document-actions">
        <Link 
          to={`/document/${document._id}`}
          className="btn btn-outline"
        >
          View Details
        </Link>
        <Link 
          to={`/chat/${document.pdfId}`}
          className="btn btn-primary"
        >
          Chat with PDF
        </Link>
      </div>
    </div>
  );
};

export default DocumentItem;
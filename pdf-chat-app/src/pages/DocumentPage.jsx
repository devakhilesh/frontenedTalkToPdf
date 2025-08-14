import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getDocumentById } from '../services/documents';
import { FaFilePdf, FaRegClock, FaRegFileAlt, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const DocumentPage = () => {
  const { docId } = useParams();
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDocument = async () => {
      setLoading(true);
      setError('');
      
      try {
        const response = await getDocumentById(docId);
        setDocument(response.data);
      } catch (err) {
        setError(err.message || 'Failed to fetch document details');
      } finally {
        setLoading(false);
      }
    };
    
    if (docId) {
      fetchDocument();
    }
  }, [docId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Link to="/dashboard" className="btn btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">Document not found</p>
          <Link to="/dashboard" className="btn btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container py-8">
        <div className="mb-6">
          <Link to="/dashboard" className="btn btn-outline">
            <FaArrowLeft className="mr-2" />
            Back to Documents
          </Link>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-start">
            <div className="bg-red-100 p-4 rounded-lg mr-6">
              <FaFilePdf className="text-red-600 text-3xl" />
            </div>
            
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-2">{document.filename}</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center text-gray-600">
                  <FaRegClock className="mr-2" />
                  <span>
                    Uploaded on {new Date(document.createdAt).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex items-center text-gray-600">
                  <FaRegFileAlt className="mr-2" />
                  <span>{(document.size / 1024).toFixed(1)} KB</span>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-700 mb-2">Document ID</h3>
                <p className="font-mono text-sm break-all">{document.pdfId}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <Link 
            to={`/chat/${document.pdfId}`} 
            className="btn btn-primary px-8 py-3 text-lg"
          >
            Chat with this Document
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DocumentPage;
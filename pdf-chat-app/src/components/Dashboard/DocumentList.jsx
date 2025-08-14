import React, { useState, useEffect } from 'react';
import DocumentItem from './DocumentItem';
import { getUserDocuments } from '../../services/documents';
import Pagination from '../Common/Pagination';

const DocumentList = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchDocuments = async (page = 1, search = '') => {
    setLoading(true);
    setError('');
    
    try {
      const response = await getUserDocuments(page, 10, search);
      setDocuments(response.data);
      setTotalPages(response.meta.totalPages);
      setCurrentPage(response.meta.page);
    } catch (err) {
      setError(err.message || 'Failed to fetch documents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDocuments(1, searchTerm);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchDocuments(page, searchTerm);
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
          onClick={() => fetchDocuments()} 
          className="mt-2 btn btn-outline btn-sm"
        >
          Retry
        </button>
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 mb-4">You haven't uploaded any documents yet.</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <form onSubmit={handleSearch} className="flex">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search documents..."
            className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button 
            type="submit"
            className="bg-primary text-white px-4 py-2 rounded-r-lg hover:bg-primary-dark"
          >
            Search
          </button>
        </form>
      </div>
      
      <div className="space-y-4">
        {documents.map((document) => (
          <DocumentItem key={document._id} document={document} />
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

export default DocumentList;
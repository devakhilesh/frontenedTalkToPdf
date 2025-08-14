import api from './api';

export const uploadPdf = async (file) => {
  try {
    const formData = new FormData();
    formData.append('pdf', file);
    
    const response = await api.post('/user/uploadFile', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const getUserDocuments = async (page = 1, limit = 10, search = '') => {
  try {
    const response = await api.get('/user/allDocs', {
      params: { page, limit, q: search }
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const getDocumentById = async (docId) => {
  try {
    const response = await api.get(`/user/singleDoc/${docId}`);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const chatWithPdf = async (pdfId, sessionId, message) => {
  try {
    const response = await api.post('/user/chat', {
      pdfId,
      sessionId,
      message
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const getChatHistory = async (page = 1, limit = 10) => {
  try {
    const response = await api.get('/user/chatHistory', {
      params: { page, limit }
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const getChatSession = async (chatId, page = 1, limit = 20) => {
  try {
    const response = await api.get(`/user/singleChat/${chatId}`, {
      params: { page, limit }
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};
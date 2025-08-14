import api from './api';

export const registerUser = async (userData) => {
  try {
    const response = await api.post('/user/register', userData);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await api.post('/user/logIn', credentials);
    if (response.data.data && response.headers['set-cookie']) {
      localStorage.setItem('x-user-token', response.headers['set-cookie'][0].split(';')[0].split('=')[1]);
    }
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const logoutUser = async () => {
  try {
    await api.post('/user/logOut');
    localStorage.removeItem('x-user-token');
    return true;
  } catch (error) {
    throw error.response.data;
  }
};

export const getUserProfile = async () => {
  try {
    const response = await api.get('/user/profile');
    return response.data.message;
  } catch (error) {
    throw error.response.data;
  }
};
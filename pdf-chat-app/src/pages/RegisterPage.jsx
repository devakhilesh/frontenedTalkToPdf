import React from 'react';
import Register from '../components/Auth/Register';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { user } = useAuth();
  
  if (user) {
    window.location.href = '/dashboard';
    return null;
  }
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Create an Account</h1>
            <p className="mt-2 text-gray-600">Join our platform to start chatting with your documents</p>
          </div>
          <Register />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
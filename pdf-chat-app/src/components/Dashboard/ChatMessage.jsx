import React from 'react';
import { FaUser, FaRobot } from 'react-icons/fa';
import moment from 'moment';

const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      {!isUser && (
        <div className="mr-3 flex-shrink-0">
          <div className="bg-blue-100 p-2 rounded-full">
            <FaRobot className="text-blue-600 text-lg" />
          </div>
        </div>
      )}
      
      <div 
        className={`max-w-[80%] rounded-xl px-4 py-3 ${
          isUser 
            ? 'bg-primary text-white rounded-tr-none' 
            : 'bg-gray-100 text-gray-800 rounded-tl-none'
        }`}
      >
        <div className="mb-1">
          {message.content}
        </div>
        
        {message.sources && message.sources.length > 0 && !isUser && (
          <div className="mt-3 pt-3 border-t border-gray-200 border-opacity-50">
            <h4 className="text-xs font-semibold mb-1">Sources:</h4>
            <div className="text-xs space-y-1">
              {message.sources.map((source, index) => (
                <div key={index} className="flex items-start">
                  <span className="inline-block bg-gray-200 rounded px-1 mr-2">Page {source.pageNumber || 'N/A'}</span>
                  <span className="truncate">{source.snippet}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className={`text-xs mt-2 ${isUser ? 'text-blue-100' : 'text-gray-500'}`}>
          {moment(message.createdAt).format('h:mm A')}
        </div>
      </div>
      
      {isUser && (
        <div className="ml-3 flex-shrink-0">
          <div className="bg-blue-100 p-2 rounded-full">
            <FaUser className="text-primary text-lg" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
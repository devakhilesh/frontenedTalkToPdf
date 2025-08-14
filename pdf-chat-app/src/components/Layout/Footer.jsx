import React from 'react';
import './Footer.css'
const Footer = () => {
  return (
    <footer className="bg-gray-100 py-8 mt-auto">
      <div className="container">
        <div className="text-center text-gray-600">
          <p>© {new Date().getFullYear()} PDFChatAI. All rights reserved.</p>
          <p className="mt-2">Powered by OpenAI and Qdrant</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
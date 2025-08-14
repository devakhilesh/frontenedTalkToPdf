import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './HomePage.css';

const HomePage = () => {
  const { user } = useAuth();

  // Path to your public folder image
  const bgImage = './bg3dd.jpg';

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="title animate-fade-up">
            Experience the Future of PDF Interaction
          </h1>
          <p className="subtitle animate-fade-up delay-200">
            Chat with your PDFs, extract instant insights, and unlock knowledge — all powered by AI.
          </p>
          {user ? (
            <Link to="/dashboard" className="btn btn-primary animate-fade-up delay-400">
              Go to Dashboard
            </Link>
          ) : (
            <Link to="/register" className="btn btn-primary animate-fade-up delay-400">
              Get Started Free
            </Link>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">How It Works</h2>
        <div className="feature-grid">
          <div className="feature-card animate-fade-in">
            <i className="fas fa-upload feature-icon"></i>
            <h3>Upload</h3>
            <p>Securely upload your PDFs with bank-level encryption.</p>
          </div>
          <div className="feature-card animate-fade-in delay-200">
            <i className="fas fa-robot feature-icon"></i>
            <h3>Chat</h3>
            <p>Ask AI in plain language and get accurate, context-aware answers.</p>
          </div>
          <div className="feature-card animate-fade-in delay-400">
            <i className="fas fa-lightbulb feature-icon"></i>
            <h3>Insights</h3>
            <p>Receive instant summaries, action points, and topic breakdowns.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

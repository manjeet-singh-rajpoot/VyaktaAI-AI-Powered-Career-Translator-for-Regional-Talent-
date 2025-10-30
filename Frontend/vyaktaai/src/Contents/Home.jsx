import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
  const stats = [
    { label: 'Profiles Translated', value: '12K+', color: '#F59E0B' },
    { label: 'Languages Supported', value: '8+', color: '#10B981' },
    { label: 'Career Paths Mapped', value: '3.5K+', color: '#3B82F6' },
    { label: 'NGOs Onboarded', value: '120+', color: '#EF4444' },
  ];

  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="badge">🔍 AI-Powered Career Translator</div>
          <h1 className="hero-title">
            Express Your Skills<br />Empower Your Journey
          </h1>
          <p className="hero-subtitle">
            VyaktaAI helps regional workers turn practical experience into global career roadmaps—using AI, voice input, and bilingual guidance.
          </p>
          <div className="hero-buttons">
              <Link to="/Upload" className="btn btn-primary">Upload Resume / Voice</Link>
            <button className="btn btn-outline">View Sample Roadmap</button>
          </div>

          {/* Stats */}
          <div className="stats">
            {stats.map((stat, index) => (
              <div className="stat" key={index}>
                <div className="stat-number" style={{ color: stat.color }}>{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="badge">Why VyaktaAI</div>
            <h2>Bridging Local Talent to Global Platforms</h2>
            <p>We decode regional experience and map it to international job standards like ESCO and O*NET—making every skill visible and valuable.</p>
          </div>

          <div className="features-grid">
            <div className="card feature-card">
              <div className="feature-icon">🗣️</div>
              <h3>Voice-to-Profile</h3>
              <p>Speak your experience in Hindi or Marathi—our AI converts it into a structured global resume.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🌐</div>
              <h3>Global Role Mapping</h3>
              <p>We match your skills to international job roles using career ontologies and smart parsing.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">📋</div>
              <h3>Roadmap Generator</h3>
              <p>Get a personalized career path with training suggestions and freelance onboarding guides.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🤝</div>
              <h3>NGO Trainer Panel</h3>
              <p>Enable local trainers to validate profiles and guide learners with bilingual dashboards.</p>
            </div>
          </div>
        </div>
      </section>
       {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2025 VyaktaAI. Made with empathy for India’s workforce.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;

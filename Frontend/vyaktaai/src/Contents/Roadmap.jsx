import React from 'react';
import './Roadmap.css';

function Roadmap() {
  const roadmapSteps = [
    {
      title: 'Skill Extraction',
      icon: '🧠',
      description: 'Your resume or voice input is parsed using AI to identify key skills, certifications, and experience.',
    },
    {
      title: 'Global Role Mapping',
      icon: '🌍',
      description: 'We match your skills to international job roles using ESCO and O*NET standards.',
    },
    {
      title: 'Career Path Suggestion',
      icon: '📈',
      description: 'Based on your profile, we generate a personalized roadmap with training and freelance options.',
    },
    {
      title: 'NGO Validation',
      icon: '🤝',
      description: 'Local trainers and institutes can review and validate your roadmap for accuracy and impact.',
    },
    {
      title: 'Download & Share',
      icon: '📤',
      description: 'You can download your roadmap or share it with recruiters and freelance platforms.',
    },
  ];

  return (
    <div className="roadmap-wrapper">
      {/* Header */}
      <header className="roadmap-header">
        <div className="container">
          <div className="badge">🗺️ Career Roadmap</div>
          <h1>Your Journey from Skills to Global Opportunities</h1>
          <p>VyaktaAI creates a step-by-step roadmap based on your experience—helping you grow, train, and connect with global platforms.</p>
        </div>
      </header>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <div className="section-header">
            <h2>Roadmap Overview</h2>
            <p>Each step is designed to guide you from local experience to global recognition.</p>
          </div>

          <div className="timeline-grid">
            {roadmapSteps.map((step, index) => (
              <div className="timeline-card" key={index}>
                <div className="timeline-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Suggestions */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="badge">🎓 Training Suggestions</div>
            <h2>Upskill with Confidence</h2>
            <p>We recommend certified courses and platforms to help you grow in your mapped career path.</p>
          </div>

          <div className="training-grid">
            <div className="card training-card">
              <h3>Electrician → Smart Home Technician</h3>
              <p>Suggested: IoT Basics, Smart Wiring, Safety Compliance</p>
              <button className="btn btn-primary">View Courses</button>
            </div>
            <div className="card training-card">
              <h3>Tailor → Fashion Freelancer</h3>
              <p>Suggested: Digital Design, Freelance Platforms, Portfolio Building</p>
              <button className="btn btn-primary">View Courses</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2025 VyaktaAI. Empowering India’s workforce with AI.</p>
        </div>
      </footer>
    </div>
  );
}

export default Roadmap;

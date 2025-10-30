import React from 'react';
import './About.css';

function About() {
  const values = [
    { icon: '🤝', title: 'Inclusivity', description: 'We believe every skill—spoken or unspoken—deserves recognition.' },
    { icon: '🌍', title: 'Global Access', description: 'We connect regional talent to international opportunities.' },
    { icon: '🧠', title: 'AI for Good', description: 'We use technology to uplift, not replace, human potential.' },
  ];

  const team = [
    { name: 'Anjali Verma', role: 'Community Trainer', icon: '🎤' },
    { name: 'Ravi Sharma', role: 'AI Engineer', icon: '💻' },
    { name: 'Fatima Khan', role: 'NGO Partner Lead', icon: '🏫' },
  ];

  const milestones = [
    { year: '2023', event: 'Idea born during rural skilling workshop in Bihar' },
    { year: '2024', event: 'Prototype launched with 3 languages and voice input' },
    { year: '2025', event: 'Partnered with 50+ NGOs and 10 freelance platforms' },
  ];

  return (
    <div className="about-wrapper">
      {/* Header */}
      <header className="about-header">
        <div className="container">
          <div className="badge">🌱 About VyaktaAI</div>
          <h1>Making Invisible Skills Visible</h1>
          <p>VyaktaAI is an AI-powered platform that helps regional workers express their experience in a way the world understands—through resumes, roadmaps, and recognition.</p>
        </div>
      </header>

      {/* Mission Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Our Mission</h2>
            <p>To bridge the gap between vernacular experience and global opportunity using AI, empathy, and design.</p>
          </div>

          <div className="values-grid">
            {values.map((val, index) => (
              <div className="card value-card" key={index}>
                <div className="value-icon">{val.icon}</div>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="badge">👥 Our Team</div>
            <h2>Built by Trainers, Technologists & Dreamers</h2>
            <p>We are a collective of educators, engineers, and community leaders working to make skills speak louder than degrees.</p>
          </div>

          <div className="team-grid">
            {team.map((member, index) => (
              <div className="card team-card" key={index}>
                <div className="team-icon">{member.icon}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">📅 Our Journey</div>
            <h2>From Local Conversations to Global Impact</h2>
          </div>

          <div className="timeline">
            {milestones.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-event">{item.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2025 VyaktaAI. Built with purpose, powered by people.</p>
        </div>
      </footer>
    </div>
  );
}

export default About;

import React, { useState } from 'react';
import './Upload.css';

function Upload() {
  const [fileName, setFileName] = useState('');
  const [voiceUploaded, setVoiceUploaded] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setFileName(file.name);
  };

  const handleVoiceUpload = () => {
    setVoiceUploaded(true);
  };

  return (
    <div className="upload-wrapper">
      {/* Header */}
      <header className="upload-header">
        <div className="container">
          <div className="badge">📤 Upload Your Skills</div>
          <h1>Transform Your Experience into a Global Career Profile</h1>
          <p>VyaktaAI accepts resumes in Hindi or voice recordings. Our AI will parse your input and generate a personalized roadmap.</p>
        </div>
      </header>

      {/* Upload Section */}
      <section className="upload-section">
        <div className="container">
          <div className="upload-box">
            <h2>Upload Resume (PDF/DOCX)</h2>
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileUpload} />
            {fileName && <p className="file-name">Uploaded: {fileName}</p>}
          </div>

          <div className="upload-box">
            <h2>Or Record Your Voice</h2>
            <button className="btn btn-primary" onClick={handleVoiceUpload}>🎙️ Start Recording</button>
            {voiceUploaded && <p className="file-name">Voice uploaded successfully!</p>}
          </div>
        </div>
      </section>

      {/* AI Parsing Info */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="badge">🧠 How It Works</div>
            <h2>AI-Powered Skill Extraction</h2>
            <p>We use NLP and career ontologies to map your skills to global job roles like ESCO and O*NET.</p>
          </div>

          <div className="features-grid">
            <div className="card feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Skill Detection</h3>
              <p>Our AI scans your input and identifies key skills, certifications, and experience.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🌍</div>
              <h3>Global Role Mapping</h3>
              <p>We match your skills to international job standards and freelance platforms.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">📈</div>
              <h3>Roadmap Generation</h3>
              <p>Get a visual career path with training suggestions and onboarding guides.</p>
            </div>
          </div>
        </div>
      </section>

      {/* NGO Support Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">🤝 NGO Support</div>
            <h2>Empowering Trainers & Institutes</h2>
            <p>NGOs and training centers can validate profiles, suggest improvements, and guide learners using our admin dashboard.</p>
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

export default Upload;

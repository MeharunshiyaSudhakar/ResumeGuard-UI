import { useNavigate } from "react-router-dom";
import { FaFacebook, FaWhatsapp, FaInstagram, FaYoutube } from "react-icons/fa";
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* Shooting Stars Effect */}
      <div className="shooting-star"></div>
      <div className="shooting-star"></div>
      <div className="shooting-star"></div>

      {/* Constant Header */}
      <header className="glass-header">
        <div className="header-content">
          <div className="logo-title">
            <h2 className="site-title">Resume Guard</h2>
          </div>
          
          <nav className="nav-links">
            <a href="/" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaYoutube />
            </a>
            <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section - Main Content */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="main-title">Resume Guard System</h1>
          
          <p className="description">
            <span>Professional resume building platform</span> with ATS optimization, 
            company-specific tailoring, and expert-crafted templates to boost your career opportunities.
          </p>
          
          <div className="button-container">
            <button className="glitter-button">📄 Resume Template</button>
            <button className="glitter-button">⚡ Generate Resume</button>
            <button className="glitter-button">📊 Check ATS Grade</button>
            <button className="glitter-button" onClick={() => navigate("/company-checker")}>
              🏢 Company Specific
            </button>
          </div>
        </div>
      </section>

      {/* About Section - Separate */}
      <section className="about-section" id="about">
        <div className="about-container">
          <h2 className="section-title">About Us</h2>
          
          <div className="about-content-split">
            {/* College Info Card */}
            <div className="about-card">
              <h3>🎓 KEC College</h3>
              <p className="about-text">
                We are passionate students from the Department of Computer Science and Design 
                at Kongu Engineering College, dedicated to helping fellow students and professionals 
                build better resumes that stand out.
              </p>
              <div className="achievement-badge">
                🏆 50+ Successful Resume Placements
              </div>
            </div>

            {/* Team Card */}
            <div className="about-card">
              <h3>👥 Our Team</h3>
              <div className="team-members">
                <div className="team-member">
                  <div className="member-icon">👨‍💻</div>
                  <div className="member-info">
                    <span className="member-name">Mohaideen Abdul Kathar S</span>
                    <span className="member-role">Lead Developer & Backend Developer</span>
                  </div>
                </div>
                
                <div className="team-member">
                  <div className="member-icon">👩‍💻</div>
                  <div className="member-info">
                    <span className="member-name">Meharun Shiya S</span>
                    <span className="member-role">Frontend Developer & UI Designer</span>
                  </div>
                </div>
                
                <div className="team-member">
                  <div className="member-icon">👨‍🎓</div>
                  <div className="member-info">
                    <span className="member-name">CSD Department</span>
                    <span className="member-role">Class of 2023-2027</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Separate */}
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <h2 className="section-title">Contact Us</h2>
          
          <div className="contact-content">
            <div className="contact-card">
              <h3>📞 Get in Touch</h3>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <div className="contact-details">
                    <div className="contact-label">Primary Email</div>
                    <div className="contact-value">mohaideenabdulkathars.23csd@kongu.edu</div>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">📨</div>
                  <div className="contact-details">
                    <div className="contact-label">Secondary Email</div>
                    <div className="contact-value">meharunshiyas.23csd@kongu.edu</div>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">📱</div>
                  <div className="contact-details">
                    <div className="contact-label">Phone / WhatsApp</div>
                    <div className="contact-value">+91 89730 16298</div>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div className="contact-details">
                    <div className="contact-label">Campus Location</div>
                    <div className="contact-value">Kongu Engineering College, Perundurai, Erode - 638060</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-footer">
        <div className="footer-content">
          <div className="copyright">
            <p>© 2024 Resume Guard System. All Rights Reserved.</p>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Designed with 💫 by KEC CSD Students</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
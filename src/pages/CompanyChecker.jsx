import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaFacebook, FaWhatsapp, FaInstagram, FaYoutube, FaCloudUploadAlt } from "react-icons/fa";
import { MdInsertDriveFile } from "react-icons/md";
import "./CompanyChecker.css";

function CompanyChecker() {
  const navigate = useNavigate();
  const [jobDescription, setJobDescription] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("resume", resumeFile);
    formData.append("JD", jobDescription);

    setLoading(true);

    const response = await fetch("http://127.0.0.1:8000/btn4_resume_JD", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="company-checker-container">
      {/* Glass Header */}
      <header className="glass-header">
        <div className="header-content">
          <div className="logo-title">
            <h2 className="site-title">Resume Guard</h2>
          </div>
          
          <nav className="nav-links">
            <a href="/" className="nav-link">Home</a>
            <a href="/#about" className="nav-link">About</a>
            <a href="/#contact" className="nav-link">Contact</a>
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

      {/* Main Content Wrapper */}
      <div className="checker-wrapper">
        {/* Back Button */}
        <button className="back-button" onClick={() => navigate("/")}>
          <FaArrowLeft /> Back to Home
        </button>

        {/* Main Content */}
        <div className="checker-content">
          <h2 className="checker-title">Company Specific Resume Checker</h2>

          {/* Job Description */}
          <div className="input-group">
            <label className="input-label">📋 Job Description</label>
            <textarea
              placeholder="Paste Job Description Here..."
              rows="8"
              className="textarea-field"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>

          {/* Resume Upload - NEW MODERN STYLE */}
          <div className="input-group">
            <label className="input-label">📄 Upload Resume (PDF/DOC)</label>
            
            {/* Modern Upload Card */}
            <div className="upload-card">
              <input
                type="file"
                id="resume-upload"
                className="file-input-hidden"
                accept=".pdf,.doc,.docx"
                disabled={!jobDescription}
                onChange={(e) => setResumeFile(e.target.files[0])}
              />
              
              {!resumeFile ? (
                <label 
                  htmlFor="resume-upload" 
                  className={`upload-area ${!jobDescription ? 'disabled' : ''}`}
                >
                  <div className="upload-icon-wrapper">
                    <FaCloudUploadAlt className="upload-icon-large" />
                  </div>
                  <div className="upload-text">
                    <span className="upload-main-text">Click to browse</span>
                    <span className="upload-sub-text">or drag and drop your resume</span>
                  </div>
                  <div className="upload-hint">Supports: PDF, DOC, DOCX (Max 10MB)</div>
                </label>
              ) : (
                <div className="file-preview">
                  <div className="file-info">
                    <MdInsertDriveFile className="file-icon" />
                    <div className="file-details">
                      <span className="file-name">{resumeFile.name}</span>
                      <span className="file-size">
                        {(resumeFile.size / 1024).toFixed(2)} KB
                      </span>
                    </div>
                  </div>
                  <label 
                    htmlFor="resume-upload" 
                    className={`change-file-btn ${!jobDescription ? 'disabled' : ''}`}
                  >
                    Change File
                  </label>
                </div>
              )}
            </div>

            {/* Hint when JD is missing */}
            {!jobDescription && (
              <div className="jd-hint">
                <span className="jd-hint-icon">⚠️</span>
                <span>Please paste job description first to enable upload</span>
              </div>
            )}
          </div>

          {/* Check Button */}
          <div className="button-wrapper">
            <button
              className={`check-button ${(!resumeFile || loading) ? 'disabled' : ''}`}
              disabled={!resumeFile || loading}
              onClick={handleSubmit}
            >
              {loading ? (
                <>
                  <span className="spinner-small"></span>
                  Checking Resume...
                </>
              ) : (
                "Check Resume"
              )}
            </button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Analyzing your resume against job description...</p>
            </div>
          )}

          {/* RESULT SECTION */}
          {result && (
            <div className="result-section">
              <h3 className="result-title">Resume Analysis Result</h3>

              {/* Invisible Text Section */}
              <div className="result-card invisible-card">
                <h4>🔍 Invisible / Suspicious Text</h4>
                <div className="result-content">
                  {result.invisible_text && result.invisible_text.trim() !== ""
                    ? result.invisible_text
                    : "No invisible content detected"}
                </div>
              </div>

              {/* Visibility Score Section */}
              <div className="result-card visibility-card">
                <h4>👁️ Visibility Score</h4>
                <div className="score-display">
                  <span className="score-number">{result.final_score_visible}%</span>
                </div>
              </div>

              {/* ATS Score Section */}
              <div className="result-card ats-card">
                <h4>⚡ ATS Score</h4>
                <div className="score-display">
                  <span className="score-number">{result["ATS Score"]}%</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="glass-footer">
        <div className="footer-content">
          <div className="copyright">
            <p>© 2024 Resume Guard System. All Rights Reserved.</p>
            <p>Designed with 💫 by KEC CSD Students</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default CompanyChecker;
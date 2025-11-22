import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Linkedin, Download, Check, X, Star } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import '../components/ApplicantReview.css';

const MOCK_CANDIDATES = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Senior Frontend Developer",
    experience: "5 years",
    email: "alex.m@example.com",
    phone: "+1 (555) 123-4567",
    matchScore: 92,
    status: "Pending",
    skills: ["React", "TypeScript", "Node.js", "Tailwind"],
    summary: "Passionate frontend developer with a focus on performance and accessibility. Led the migration of a legacy app to Next.js.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: 2,
    name: "Sam Rivera",
    role: "Full Stack Engineer",
    experience: "3 years",
    email: "sam.r@example.com",
    phone: "+1 (555) 987-6543",
    matchScore: 78,
    status: "Pending",
    skills: ["Python", "Django", "React", "AWS"],
    summary: "Full stack engineer who loves building scalable backend systems. Contributor to several open source Python projects.",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: 3,
    name: "Jordan Lee",
    role: "UI/UX Designer",
    experience: "4 years",
    email: "jordan.l@example.com",
    phone: "+1 (555) 456-7890",
    matchScore: 85,
    status: "Interviewed",
    skills: ["Figma", "Adobe XD", "Prototyping", "HTML/CSS"],
    summary: "Creative designer with a knack for user-centric interfaces. Believes that good design is invisible.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
  }
];

const ApplicantReview = () => {
  const { jobId } = useParams();
  const { jobs } = useJobs();
  const job = jobs.find(j => j.id === parseInt(jobId)) || { title: "Unknown Job" };
  
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES);
  const [selectedCandidate, setSelectedCandidate] = useState(MOCK_CANDIDATES[0]);

  const handleStatusChange = (id, newStatus) => {
    setCandidates(prev => prev.map(c => 
      c.id === id ? { ...c, status: newStatus } : c
    ));
    if (selectedCandidate.id === id) {
      setSelectedCandidate(prev => ({ ...prev, status: newStatus }));
    }
  };

  return (
    <div className="applicant-page container">
      <div className="page-header">
        <Link to="/recruiter" className="back-link">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <div className="header-content">
          <h1 className="section-title" style={{textAlign: 'left'}}>Candidate Review</h1>
          <p className="section-subtitle" style={{textAlign: 'left', marginBottom: 0}}>
            Reviewing applicants for <span className="highlight-text">{job.title}</span>
          </p>
        </div>
      </div>

      <div className="review-layout">
        {/* Candidate List */}
        <div className="candidate-list glass-panel">
          <h3 className="list-title">Applicants ({candidates.length})</h3>
          <div className="list-scroll">
            {candidates.map(candidate => (
              <div 
                key={candidate.id} 
                className={`candidate-item ${selectedCandidate.id === candidate.id ? 'active' : ''}`}
                onClick={() => setSelectedCandidate(candidate)}
              >
                <img src={candidate.avatar} alt={candidate.name} className="candidate-avatar-sm" />
                <div className="candidate-info-sm">
                  <h4>{candidate.name}</h4>
                  <div className="candidate-meta">
                    <span className={`status-badge ${candidate.status.toLowerCase()}`}>{candidate.status}</span>
                    <span className="match-score">{candidate.matchScore}% Match</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Candidate Details */}
        <div className="candidate-details glass-panel">
          <div className="details-header">
            <div className="profile-main">
              <img src={selectedCandidate.avatar} alt={selectedCandidate.name} className="candidate-avatar-lg" />
              <div>
                <h2>{selectedCandidate.name}</h2>
                <p className="candidate-role">{selectedCandidate.role} • {selectedCandidate.experience}</p>
                <div className="contact-links">
                  <a href={`mailto:${selectedCandidate.email}`} className="contact-link"><Mail size={16} /> Email</a>
                  <a href={`tel:${selectedCandidate.phone}`} className="contact-link"><Phone size={16} /> Call</a>
                  <a href="#" className="contact-link"><Linkedin size={16} /> LinkedIn</a>
                </div>
              </div>
            </div>
            <div className="action-buttons">
              <button className="btn-icon reject" onClick={() => handleStatusChange(selectedCandidate.id, 'Rejected')}>
                <X size={20} />
              </button>
              <button className="btn-icon accept" onClick={() => handleStatusChange(selectedCandidate.id, 'Shortlisted')}>
                <Check size={20} />
              </button>
            </div>
          </div>

          <div className="details-content">
            <div className="info-section">
              <h3>AI Summary</h3>
              <p>{selectedCandidate.summary}</p>
            </div>

            <div className="info-section">
              <h3>Top Skills</h3>
              <div className="skills-tags">
                {selectedCandidate.skills.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h3>Resume</h3>
              <div className="resume-preview-box">
                <div className="resume-icon">
                  <Download size={24} />
                </div>
                <div className="resume-info">
                  <span>{selectedCandidate.name}_Resume.pdf</span>
                  <span className="file-size">2.4 MB</span>
                </div>
                <button className="btn-secondary download-sm">Download</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicantReview;

import React, { useState } from 'react';
import { Plus, Users, Briefcase, TrendingUp, DollarSign, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import '../components/RecruiterDashboard.css';

const RecruiterDashboard = () => {
    const { jobs, addJob } = useJobs();
    const [showPostModal, setShowPostModal] = useState(false);
    const [newJob, setNewJob] = useState({
        title: '',
        company: '',
        location: '',
        type: 'Full-time',
        salary: '',
        tags: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewJob(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addJob({
            ...newJob,
            tags: newJob.tags.split(',').map(tag => tag.trim())
        });
        setShowPostModal(false);
        setNewJob({ title: '', company: '', location: '', type: 'Full-time', salary: '', tags: '' });
    };

    const totalApplicants = jobs.reduce((acc, job) => acc + (job.applicants || 0), 0);

    return (
        <div className="recruiter-page container">
            <div className="dashboard-header">
                <div>
                    <h1 className="section-title" style={{ textAlign: 'left' }}>Recruiter Dashboard</h1>
                    <p className="section-subtitle" style={{ textAlign: 'left', marginBottom: 0 }}>
                        Manage your job listings and track applicants.
                    </p>
                </div>
                <button className="btn-primary post-job-btn" onClick={() => setShowPostModal(true)}>
                    <Plus size={20} /> Post New Job
                </button>
            </div>

            <div className="stats-grid">
                <div className="stat-card glass-panel">
                    <div className="stat-icon-wrapper blue">
                        <Briefcase size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Active Jobs</h3>
                        <p className="stat-value">{jobs.length}</p>
                    </div>
                </div>
                <div className="stat-card glass-panel">
                    <div className="stat-icon-wrapper purple">
                        <Users size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Total Applicants</h3>
                        <p className="stat-value">{totalApplicants}</p>
                    </div>
                </div>
                <div className="stat-card glass-panel">
                    <div className="stat-icon-wrapper green">
                        <TrendingUp size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Views Today</h3>
                        <p className="stat-value">1,240</p>
                    </div>
                </div>
            </div>

            <h2 className="section-header">Your Job Listings</h2>
            <div className="listings-list">
                {jobs.map(job => (
                    <div key={job.id} className="listing-item glass-panel">
                        <div className="listing-main">
                            <h3>{job.title}</h3>
                            <p className="listing-company">{job.company} • {job.location}</p>
                            <div className="listing-meta">
                                <span>Posted: {job.posted}</span>
                                <span>Type: {job.type}</span>
                            </div>
                        </div>
                        <div className="listing-stats">
                            <div className="applicant-count">
                                <Users size={16} />
                                <span>{job.applicants || 0} Applicants</span>
                            </div>
                            <Link to={`/recruiter/job/${job.id}/candidates`} className="btn-secondary view-btn">
                                View Candidates
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {showPostModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <h2>Post a New Job</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Job Title</label>
                                <input
                                    type="text" name="title" required
                                    value={newJob.title} onChange={handleInputChange}
                                    className="input-field" placeholder="e.g. Senior React Developer"
                                />
                            </div>
                            <div className="form-group">
                                <label>Company Name</label>
                                <input
                                    type="text" name="company" required
                                    value={newJob.company} onChange={handleInputChange}
                                    className="input-field" placeholder="e.g. TechCorp"
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Location</label>
                                    <input
                                        type="text" name="location" required
                                        value={newJob.location} onChange={handleInputChange}
                                        className="input-field" placeholder="e.g. Remote"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Salary Range</label>
                                    <input
                                        type="text" name="salary" required
                                        value={newJob.salary} onChange={handleInputChange}
                                        className="input-field" placeholder="e.g. $120k - $150k"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Tags (comma separated)</label>
                                <input
                                    type="text" name="tags"
                                    value={newJob.tags} onChange={handleInputChange}
                                    className="input-field" placeholder="React, Node.js, AWS"
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setShowPostModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary">Post Job</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RecruiterDashboard;

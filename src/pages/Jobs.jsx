import React, { useState } from 'react';
import { MapPin, Building, Clock, DollarSign, Filter, Search, CheckCircle } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import '../components/Jobs.css';

const Jobs = () => {
    const { jobs } = useJobs();
    const [searchTerm, setSearchTerm] = useState('');
    const [appliedJobs, setAppliedJobs] = useState([]);

    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleApply = (jobId) => {
        setAppliedJobs(prev => [...prev, jobId]);
        // In a real app, this would make an API call
    };

    return (
        <div className="jobs-page container">
            <div className="jobs-header-section">
                <div className="header-content">
                    <h1 className="section-title" style={{ textAlign: 'left' }}>Explore Opportunities</h1>
                    <p className="section-subtitle" style={{ textAlign: 'left', marginBottom: 0 }}>
                        Find the perfect role for your skills and ambitions.
                    </p>
                </div>

                <div className="search-bar glass-panel">
                    <Search className="search-icon" size={20} />
                    <input
                        type="text"
                        placeholder="Search by job title, company, or skills..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>
            </div>

            <div className="jobs-grid">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map(job => {
                        const isApplied = appliedJobs.includes(job.id);
                        return (
                            <div key={job.id} className="job-card glass-panel">
                                <div className="job-header">
                                    <div>
                                        <h3 className="job-title">{job.title}</h3>
                                        <p className="job-company">{job.company}</p>
                                    </div>
                                    <span className="job-posted">{job.posted}</span>
                                </div>

                                <div className="job-details">
                                    <div className="detail-item">
                                        <MapPin size={16} /> {job.location}
                                    </div>
                                    <div className="detail-item">
                                        <Clock size={16} /> {job.type}
                                    </div>
                                    <div className="detail-item">
                                        <DollarSign size={16} /> {job.salary}
                                    </div>
                                </div>

                                <div className="job-tags">
                                    {job.tags.map(tag => (
                                        <span key={tag} className="job-tag">{tag}</span>
                                    ))}
                                </div>

                                <button
                                    className={`btn-primary apply-btn ${isApplied ? 'applied' : ''}`}
                                    onClick={() => handleApply(job.id)}
                                    disabled={isApplied}
                                >
                                    {isApplied ? (
                                        <>
                                            <CheckCircle size={18} style={{ marginRight: '8px' }} /> Applied
                                        </>
                                    ) : 'Apply Now'}
                                </button>
                            </div>
                        );
                    })
                ) : (
                    <div className="no-results">
                        <p>No jobs found matching "{searchTerm}"</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Jobs;

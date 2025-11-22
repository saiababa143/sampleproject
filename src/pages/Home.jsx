import React from 'react';
import { ArrowRight, Search, Upload, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../components/Home.css';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Find Your Dream Job with <br />
                            <span className="gradient-text">AI Precision</span>
                        </h1>
                        <p className="hero-subtitle">
                            Stop searching, start matching. Our advanced AI analyzes your skills
                            to connect you with opportunities that truly fit your potential.
                        </p>

                        <div className="hero-actions">
                            <Link to="/jobs" className="btn-primary hero-btn">
                                Explore Jobs <ArrowRight size={20} />
                            </Link>
                            <Link to="/resume" className="btn-secondary hero-btn">
                                Build AI Resume
                            </Link>
                        </div>

                        <div className="stats-row glass-panel">
                            <div className="stat-item">
                                <span className="stat-number">10k+</span>
                                <span className="stat-label">Active Jobs</span>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <span className="stat-number">500+</span>
                                <span className="stat-label">Top Companies</span>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <span className="stat-number">98%</span>
                                <span className="stat-label">Match Rate</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Abstract Background Elements */}
                <div className="glow-orb orb-1"></div>
                <div className="glow-orb orb-2"></div>
            </section>

            {/* Features Grid */}
            <section className="features-section container">
                <h2 className="section-title">Why Choose JobNexus?</h2>
                <p className="section-subtitle">Experience the future of recruitment</p>

                <div className="features-grid">
                    <div className="feature-card glass-panel">
                        <div className="feature-icon-wrapper">
                            <Search className="feature-icon" />
                        </div>
                        <h3>Smart Job Matching</h3>
                        <p>Our AI understands your profile beyond keywords to find roles where you'll thrive.</p>
                    </div>

                    <div className="feature-card glass-panel">
                        <div className="feature-icon-wrapper">
                            <Upload className="feature-icon" />
                        </div>
                        <h3>AI Resume Builder</h3>
                        <p>Create ATS-friendly resumes in minutes with intelligent suggestions and formatting.</p>
                    </div>

                    <div className="feature-card glass-panel">
                        <div className="feature-icon-wrapper">
                            <Zap className="feature-icon" />
                        </div>
                        <h3>Instant Feedback</h3>
                        <p>Get real-time insights on your applications and interview performance.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

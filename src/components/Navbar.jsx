import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, FileText, Users, Sparkles, LogIn, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const isActive = (path) => location.pathname === path;

    const handleLogin = () => {
        setIsLoggedIn(!isLoggedIn);
    };

    return (
        <nav className="navbar glass-panel">
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    <Sparkles className="logo-icon" />
                    <span className="logo-text">Job<span className="gradient-text">Nexus</span></span>
                </Link>

                <div className="nav-links">
                    <Link to="/jobs" className={`nav-link ${isActive('/jobs') ? 'active' : ''}`}>
                        <Briefcase size={18} />
                        <span>Jobs</span>
                    </Link>
                    <Link to="/resume" className={`nav-link ${isActive('/resume') ? 'active' : ''}`}>
                        <FileText size={18} />
                        <span>AI Resume</span>
                    </Link>
                    <Link to="/mentorship" className={`nav-link ${isActive('/mentorship') ? 'active' : ''}`}>
                        <Users size={18} />
                        <span>Mentorship</span>
                    </Link>
                    <Link to="/recruiter" className={`nav-link ${isActive('/recruiter') ? 'active' : ''}`}>
                        <Briefcase size={18} />
                        <span>Recruiter</span>
                    </Link>
                </div>

                <div className="nav-actions">
                    {isLoggedIn ? (
                        <div className="user-menu">
                            <span className="user-name">Hi, Alex</span>
                            <button className="btn-login" onClick={handleLogin}>
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <>
                            <button className="btn-login" onClick={handleLogin}>Log In</button>
                            <button className="btn-primary">Get Started</button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

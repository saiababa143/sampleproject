import React, { useState } from 'react';
import { MessageSquare, Video, Calendar, Star, CheckCircle } from 'lucide-react';
import '../components/Mentorship.css';

const MENTORS = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Senior Software Engineer at Google",
        expertise: ["React", "System Design", "Career Growth"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
    },
    {
        id: 2,
        name: "David Chen",
        role: "Product Manager at Netflix",
        expertise: ["Product Strategy", "Interview Prep", "Leadership"],
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces"
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        role: "UX Designer at Airbnb",
        expertise: ["User Research", "Figma", "Portfolio Review"],
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=faces"
    }
];

const Mentorship = () => {
    const [bookedSessions, setBookedSessions] = useState([]);

    const handleBookSession = (mentorId) => {
        setBookedSessions(prev => [...prev, mentorId]);
        // Simulate API call
        alert("Session booked successfully! Check your email for details.");
    };

    return (
        <div className="mentorship-page container">
            <div className="mentorship-header">
                <h1 className="section-title">Find Your Mentor</h1>
                <p className="section-subtitle">Connect with industry leaders to accelerate your career.</p>
            </div>

            <div className="mentors-grid">
                {MENTORS.map(mentor => {
                    const isBooked = bookedSessions.includes(mentor.id);
                    return (
                        <div key={mentor.id} className="mentor-card glass-panel">
                            <div className="mentor-profile">
                                <img src={mentor.image} alt={mentor.name} className="mentor-image" />
                                <div className="mentor-info">
                                    <h3>{mentor.name}</h3>
                                    <p className="mentor-role">{mentor.role}</p>
                                    <div className="mentor-rating">
                                        <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
                                        <span>{mentor.rating}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mentor-expertise">
                                {mentor.expertise.map(skill => (
                                    <span key={skill} className="expertise-tag">{skill}</span>
                                ))}
                            </div>

                            <div className="mentor-actions">
                                <button className="btn-secondary action-btn">
                                    <MessageSquare size={18} /> Chat
                                </button>
                                <button
                                    className={`btn-primary action-btn ${isBooked ? 'booked' : ''}`}
                                    onClick={() => handleBookSession(mentor.id)}
                                    disabled={isBooked}
                                >
                                    {isBooked ? (
                                        <>
                                            <CheckCircle size={18} /> Booked
                                        </>
                                    ) : (
                                        <>
                                            <Calendar size={18} /> Book Session
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Mentorship;

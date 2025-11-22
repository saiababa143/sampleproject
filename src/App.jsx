import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import ResumeBuilder from './pages/ResumeBuilder';
import Mentorship from './pages/Mentorship';
import RecruiterDashboard from './pages/RecruiterDashboard';
import ApplicantReview from './pages/ApplicantReview';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/resume" element={<ResumeBuilder />} />
        <Route path="/mentorship" element={<Mentorship />} />
        <Route path="/recruiter" element={<RecruiterDashboard />} />
        <Route path="/recruiter/job/:jobId/candidates" element={<ApplicantReview />} />
      </Routes>
    </div>
  );
}

export default App;

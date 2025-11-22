import React, { createContext, useState, useContext } from 'react';

const JobContext = createContext();

const INITIAL_JOBS = [
    {
        id: 1,
        title: "Senior Frontend Engineer",
        company: "TechCorp AI",
        location: "San Francisco, CA (Remote)",
        type: "Full-time",
        salary: "$140k - $180k",
        tags: ["React", "TypeScript", "AI"],
        posted: "2 days ago",
        applicants: 12
    },
    {
        id: 2,
        title: "Product Designer",
        company: "Creative Studio",
        location: "New York, NY",
        type: "Contract",
        salary: "$90k - $120k",
        tags: ["Figma", "UI/UX", "Design System"],
        posted: "5 hours ago",
        applicants: 8
    },
    {
        id: 3,
        title: "Machine Learning Engineer",
        company: "DataFlow Systems",
        location: "Austin, TX",
        type: "Full-time",
        salary: "$160k - $210k",
        tags: ["Python", "PyTorch", "NLP"],
        posted: "1 day ago",
        applicants: 24
    },
    {
        id: 4,
        title: "DevOps Specialist",
        company: "CloudScale",
        location: "Remote",
        type: "Full-time",
        salary: "$130k - $160k",
        tags: ["AWS", "Kubernetes", "Terraform"],
        posted: "3 days ago",
        applicants: 5
    },
    {
        id: 5,
        title: "Backend Developer",
        company: "FinTech Solutions",
        location: "Chicago, IL",
        type: "Full-time",
        salary: "$120k - $150k",
        tags: ["Node.js", "PostgreSQL", "Redis"],
        posted: "1 week ago",
        applicants: 18
    }
];

export const JobProvider = ({ children }) => {
    const [jobs, setJobs] = useState(() => {
        try {
            const savedJobs = localStorage.getItem('jobNexus_jobs');
            return savedJobs ? JSON.parse(savedJobs) : INITIAL_JOBS;
        } catch (error) {
            console.error("Failed to load jobs from localStorage:", error);
            return INITIAL_JOBS;
        }
    });

    const addJob = (newJob) => {
        setJobs(prev => {
            const updatedJobs = [{
                id: Date.now(),
                posted: "Just now",
                applicants: 0,
                ...newJob
            }, ...prev];
            try {
                localStorage.setItem('jobNexus_jobs', JSON.stringify(updatedJobs));
            } catch (error) {
                console.error("Failed to save jobs to localStorage:", error);
            }
            return updatedJobs;
        });
    };

    return (
        <JobContext.Provider value={{ jobs, addJob }}>
            {children}
        </JobContext.Provider>
    );
};

export const useJobs = () => useContext(JobContext);

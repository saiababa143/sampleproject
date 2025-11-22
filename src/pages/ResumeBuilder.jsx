import React, { useState } from 'react';
import { FileText, Wand2, Download, Loader2 } from 'lucide-react';
import '../components/ResumeBuilder.css';

const ResumeBuilder = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        title: '',
        skills: '',
        experience: ''
    });
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedContent, setGeneratedContent] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const generateAIContent = () => {
        setIsGenerating(true);
        // Simulate AI delay
        setTimeout(() => {
            const enhancedExperience = formData.experience
                ? `• Spearheaded key initiatives as ${formData.title}, resulting in 20% efficiency increase.\n• ${formData.experience}\n• Collaborated with cross-functional teams to deliver high-impact solutions.`
                : `• Led development of scalable web applications using modern technologies.\n• Optimized performance and reduced load times by 40%.\n• Mentored junior developers and established best practices.`;

            setGeneratedContent({
                ...formData,
                experience: enhancedExperience,
                summary: `Results-driven ${formData.title} with expertise in ${formData.skills}. Proven track record of delivering innovative solutions.`
            });
            setIsGenerating(false);
        }, 1500);
    };

    const downloadResume = () => {
        const element = document.createElement("a");
        const file = new Blob([JSON.stringify(generatedContent || formData, null, 2)], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "resume.txt";
        document.body.appendChild(element);
        element.click();
    };

    return (
        <div className="resume-page container">
            <div className="resume-header">
                <h1 className="section-title">AI Resume Builder</h1>
                <p className="section-subtitle">Create a professional, ATS-friendly resume in minutes.</p>
            </div>

            <div className="resume-layout">
                <div className="resume-editor glass-panel">
                    <div className="editor-header">
                        <h2><Wand2 size={20} className="icon-pulse" /> AI Assistant</h2>
                        <p>Describe your experience and let AI format it.</p>
                    </div>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="John Doe"
                            className="input-field"
                        />
                    </div>

                    <div className="form-group">
                        <label>Job Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            placeholder="e.g. Senior Product Manager"
                            className="input-field"
                        />
                    </div>

                    <div className="form-group">
                        <label>Key Skills</label>
                        <textarea
                            name="skills"
                            value={formData.skills}
                            onChange={handleInputChange}
                            placeholder="List your top skills..."
                            className="input-field textarea-field"
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label>Experience Notes</label>
                        <textarea
                            name="experience"
                            value={formData.experience}
                            onChange={handleInputChange}
                            placeholder="Paste your rough notes here..."
                            className="input-field textarea-field large"
                        ></textarea>
                    </div>

                    <button
                        className="btn-primary generate-btn"
                        onClick={generateAIContent}
                        disabled={isGenerating}
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="animate-spin" size={20} style={{ marginRight: '8px' }} />
                                Enhancing...
                            </>
                        ) : (
                            <>
                                <Wand2 size={20} style={{ marginRight: '8px' }} />
                                Generate AI Resume
                            </>
                        )}
                    </button>
                </div>

                <div className="resume-preview glass-panel">
                    {(generatedContent || formData.fullName) ? (
                        <div className="preview-content">
                            <div className="preview-header">
                                <h2>{generatedContent?.fullName || formData.fullName || "Your Name"}</h2>
                                <p className="preview-title">{generatedContent?.title || formData.title || "Job Title"}</p>
                            </div>

                            <div className="preview-section">
                                <h3>Professional Summary</h3>
                                <p>{generatedContent?.summary || "Your professional summary will appear here..."}</p>
                            </div>

                            <div className="preview-section">
                                <h3>Skills</h3>
                                <p>{generatedContent?.skills || formData.skills || "Skills list..."}</p>
                            </div>

                            <div className="preview-section">
                                <h3>Experience</h3>
                                <div className="preview-experience">
                                    {(generatedContent?.experience || formData.experience || "").split('\n').map((line, i) => (
                                        <p key={i}>{line}</p>
                                    ))}
                                </div>
                            </div>

                            <button className="btn-secondary download-btn" onClick={downloadResume}>
                                <Download size={18} /> Download Resume
                            </button>
                        </div>
                    ) : (
                        <div className="preview-placeholder">
                            <FileText size={64} className="preview-icon" />
                            <h3>Your Resume Preview</h3>
                            <p>Fill out the details to see your resume take shape.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;

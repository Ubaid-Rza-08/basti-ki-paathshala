import React, { useState } from 'react';
import { applicationAPI } from '../services/api';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    applicationType: 'intern',
    position: '',
    experience: '',
    motivation: '',
    skills: '',
    availableStartDate: '',
    preferredDuration: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const positions = {
    intern: [
      'Software Development Intern',
      'Marketing Intern',
      'Design Intern',
      'Business Development Intern',
      'Data Analytics Intern',
      'HR Intern',
      'Finance Intern',
      'Operations Intern'
    ],
    volunteer: [
      'Community Outreach Volunteer',
      'Event Coordinator Volunteer',
      'Education Support Volunteer',
      'Environmental Conservation Volunteer',
      'Healthcare Support Volunteer',
      'Social Media Volunteer',
      'Fundraising Volunteer',
      'Administrative Support Volunteer'
    ]
  };

  const durations = {
    intern: ['1-3 months', '3-6 months', '6-12 months', '12+ months'],
    volunteer: ['1-2 hours/week', '3-5 hours/week', '6-10 hours/week', '10+ hours/week']
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.position) newErrors.position = 'Position is required';
    if (!formData.experience.trim()) newErrors.experience = 'Experience is required';
    if (!formData.motivation.trim()) newErrors.motivation = 'Motivation is required';
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation
    const phoneRegex = /^[+]?[0-9\s\-\(\)]{10,15}$/;
    if (formData.phone && !phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    // Text length validation
    if (formData.experience && formData.experience.length < 10) {
      newErrors.experience = 'Experience must be at least 10 characters';
    }
    if (formData.motivation && formData.motivation.length < 10) {
      newErrors.motivation = 'Motivation must be at least 10 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      await applicationAPI.createApplication(formData);
      setSuccess(true);
      setShowForm(false);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        applicationType: 'intern',
        position: '',
        experience: '',
        motivation: '',
        skills: '',
        availableStartDate: '',
        preferredDuration: ''
      });
    } catch (error) {
      if (error.response?.data) {
        if (typeof error.response.data === 'object' && !error.response.data.error) {
          setErrors(error.response.data);
        } else {
          setErrors({ submit: error.response.data.error || 'Submission failed' });
        }
      } else {
        setErrors({ submit: 'Network error. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSuccess(false);
    setShowForm(true);
    setErrors({});
  };

  if (success && !showForm) {
    return (
      <div className="form-container">
        <div className="success-message">
          <div className="success-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <h2>Application Submitted Successfully!</h2>
          <p>Thank you for your interest! We have received your application and will review it shortly.</p>
          <p>You will receive an email confirmation at <strong>{formData.email}</strong></p>
          <div className="success-actions">
            <button onClick={resetForm} className="btn btn-primary">
              Submit Another Application
            </button>
            <button onClick={() => window.location.href = '/'} className="btn btn-secondary">
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-header">
        <h1>
          <i className={`fas ${formData.applicationType === 'intern' ? 'fa-graduation-cap' : 'fa-heart'}`}></i>
          Apply for {formData.applicationType === 'intern' ? 'Internship' : 'Volunteer'} Position
        </h1>
        <p>Join our community and start making an impact today</p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        {/* Application Type Selection */}
        <div className="form-section">
          <h3><i className="fas fa-user-tag"></i> Application Type</h3>
          <div className="radio-group">
            <label className={`radio-option ${formData.applicationType === 'intern' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="applicationType"
                value="intern"
                checked={formData.applicationType === 'intern'}
                onChange={handleInputChange}
              />
              <div className="radio-content">
                <i className="fas fa-graduation-cap"></i>
                <span>Internship</span>
              </div>
            </label>
            <label className={`radio-option ${formData.applicationType === 'volunteer' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="applicationType"
                value="volunteer"
                checked={formData.applicationType === 'volunteer'}
                onChange={handleInputChange}
              />
              <div className="radio-content">
                <i className="fas fa-heart"></i>
                <span>Volunteer</span>
              </div>
            </label>
          </div>
        </div>

        {/* Personal Information */}
        <div className="form-section">
          <h3><i className="fas fa-user"></i> Personal Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className={errors.fullName ? 'error' : ''}
                placeholder="Enter your full name"
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? 'error' : ''}
                placeholder="your.email@example.com"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={errors.phone ? 'error' : ''}
                placeholder="+1 (555) 123-4567"
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
          </div>
        </div>

        {/* Position Information */}
        <div className="form-section">
          <h3><i className="fas fa-briefcase"></i> Position Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="position">Preferred Position *</label>
              <select
                id="position"
                name="position"
                value={formData.position}
                onChange={handleInputChange}
                className={errors.position ? 'error' : ''}
              >
                <option value="">Select a position</option>
                {positions[formData.applicationType].map((pos, index) => (
                  <option key={index} value={pos}>{pos}</option>
                ))}
              </select>
              {errors.position && <span className="error-message">{errors.position}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="availableStartDate">Available Start Date</label>
              <input
                type="date"
                id="availableStartDate"
                name="availableStartDate"
                value={formData.availableStartDate}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="preferredDuration">
                {formData.applicationType === 'intern' ? 'Preferred Duration' : 'Time Commitment'}
              </label>
              <select
                id="preferredDuration"
                name="preferredDuration"
                value={formData.preferredDuration}
                onChange={handleInputChange}
              >
                <option value="">Select duration</option>
                {durations[formData.applicationType].map((duration, index) => (
                  <option key={index} value={duration}>{duration}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Experience and Skills */}
        <div className="form-section">
          <h3><i className="fas fa-tools"></i> Experience & Skills</h3>
          <div className="form-group">
            <label htmlFor="experience">Relevant Experience *</label>
            <textarea
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              rows="4"
              className={errors.experience ? 'error' : ''}
              placeholder="Describe your relevant experience, education, and background..."
            />
            {errors.experience && <span className="error-message">{errors.experience}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="skills">Skills & Competencies</label>
            <textarea
              id="skills"
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              rows="3"
              placeholder="List your relevant skills, tools, technologies, or competencies..."
            />
          </div>
        </div>

        {/* Motivation */}
        <div className="form-section">
          <h3><i className="fas fa-lightbulb"></i> Motivation</h3>
          <div className="form-group">
            <label htmlFor="motivation">Why do you want to join us? *</label>
            <textarea
              id="motivation"
              name="motivation"
              value={formData.motivation}
              onChange={handleInputChange}
              rows="4"
              className={errors.motivation ? 'error' : ''}
              placeholder="Tell us about your motivation, goals, and what you hope to achieve..."
            />
            {errors.motivation && <span className="error-message">{errors.motivation}</span>}
          </div>
        </div>

        {/* Submit Button */}
        <div className="form-submit">
          {errors.submit && <div className="error-message submit-error">{errors.submit}</div>}
          <button 
            type="submit" 
            className="btn btn-primary btn-large"
            disabled={loading}
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Submitting...
              </>
            ) : (
              <>
                <i className="fas fa-paper-plane"></i>
                Submit Application
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
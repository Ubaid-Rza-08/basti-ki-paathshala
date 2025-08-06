import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { applicationAPI } from '../services/api';

const Home = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    interns: 0,
    volunteers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const response = await applicationAPI.getStatistics();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: 'fas fa-graduation-cap',
      title: 'Internship Programs',
      description: 'Join our comprehensive internship programs and gain valuable industry experience with mentorship from professionals.',
      color: '#4f46e5'
    },
    {
      icon: 'fas fa-heart',
      title: 'Volunteer Opportunities',
      description: 'Make a difference in your community through meaningful volunteer work that creates lasting impact.',
      color: '#059669'
    },
    {
      icon: 'fas fa-users',
      title: 'Community Network',
      description: 'Connect with like-minded individuals and build professional relationships that last a lifetime.',
      color: '#dc2626'
    },
    {
      icon: 'fas fa-trophy',
      title: 'Skill Development',
      description: 'Enhance your skills through hands-on projects, workshops, and training programs.',
      color: '#d97706'
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Shape Your Future with 
              <span className="gradient-text"> Meaningful Experience</span>
            </h1>
            <p className="hero-description">
              Join our dynamic community of interns and volunteers. Whether you're looking to 
              gain professional experience or make a positive impact, we have opportunities 
              that will help you grow and contribute to something greater.
            </p>
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                <i className="fas fa-rocket"></i>
                Start Your Journey
              </Link>
              <a href="#features" className="btn btn-secondary btn-large">
                <i className="fas fa-info-circle"></i>
                Learn More
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card">
              <i className="fas fa-users"></i>
              <h3>Join Our Community</h3>
              <p>Connect, Learn, Grow</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {loading ? (
              <div className="loading-spinner">
                <i className="fas fa-spinner fa-spin"></i>
                <p>Loading statistics...</p>
              </div>
            ) : (
              <>
                <div className="stat-card">
                  <div className="stat-icon total">
                    <i className="fas fa-clipboard-list"></i>
                  </div>
                  <div className="stat-content">
                    <h3>{stats.total}</h3>
                    <p>Total Applications</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon pending">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="stat-content">
                    <h3>{stats.pending}</h3>
                    <p>Pending Review</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon interns">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <div className="stat-content">
                    <h3>{stats.interns}</h3>
                    <p>Intern Applications</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon volunteers">
                    <i className="fas fa-heart"></i>
                  </div>
                  <div className="stat-content">
                    <h3>{stats.volunteers}</h3>
                    <p>Volunteer Applications</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Our Program?</h2>
            <p>Discover the benefits of joining our intern and volunteer community</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card" style={{'--feature-color': feature.color}}>
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make an Impact?</h2>
            <p>Join hundreds of others who have already started their journey with us</p>
            <Link to="/register" className="btn btn-primary btn-large">
              <i className="fas fa-arrow-right"></i>
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
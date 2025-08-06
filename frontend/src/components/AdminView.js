import React, { useState, useEffect } from 'react';
import { applicationAPI } from '../services/api';

const AdminView = () => {
  const [applications, setApplications] = useState([]);
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    status: '',
    search: ''
  });
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    interns: 0,
    volunteers: 0
  });
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchApplications();
    fetchStatistics();
  }, []);

  useEffect(() => {
    filterApplications();
  }, [applications, filters]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await applicationAPI.getAllApplications();
      setApplications(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch applications');
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const response = await applicationAPI.getStatistics();
      setStats(response.data);
    } catch (err) {
      console.error('Error fetching statistics:', err);
    }
  };

  const filterApplications = () => {
    let filtered = [...applications];

    if (filters.type) {
      filtered = filtered.filter(app => app.applicationType === filters.type);
    }

    if (filters.status) {
      filtered = filtered.filter(app => app.status === filters.status);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(app => 
        app.fullName.toLowerCase().includes(searchLower) ||
        app.email.toLowerCase().includes(searchLower) ||
        app.position.toLowerCase().includes(searchLower)
      );
    }

    setFilteredApplications(filtered);
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await applicationAPI.updateApplicationStatus(id, newStatus);
      setApplications(prev => 
        prev.map(app => 
          app.id === id ? { ...app, status: newStatus } : app
        )
      );
      fetchStatistics(); // Refresh stats
      if (selectedApplication && selectedApplication.id === id) {
        setSelectedApplication(prev => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await applicationAPI.deleteApplication(id);
        setApplications(prev => prev.filter(app => app.id !== id));
        fetchStatistics();
        if (selectedApplication && selectedApplication.id === id) {
          setShowModal(false);
          setSelectedApplication(null);
        }
      } catch (err) {
        console.error('Error deleting application:', err);
        alert('Failed to delete application');
      }
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      status: '',
      search: ''
    });
  };

  const openModal = (application) => {
    setSelectedApplication(application);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedApplication(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return '#10b981';
      case 'rejected': return '#ef4444';
      case 'pending': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="admin-container">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1><i className="fas fa-cog"></i> Admin Dashboard</h1>
        <p>Manage intern and volunteer applications</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid admin-stats">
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
          <div className="stat-icon approved">
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.approved}</h3>
            <p>Approved</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon rejected">
            <i className="fas fa-times-circle"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.rejected}</h3>
            <p>Rejected</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filters-container">
          <div className="filter-group">
            <label>Search:</label>
            <div className="search-input">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search by name, email, or position..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>
          </div>
          
          <div className="filter-group">
            <label>Type:</label>
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
            >
              <option value="">All Types</option>
              <option value="intern">Intern</option>
              <option value="volunteer">Volunteer</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Status:</label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          
          <button onClick={clearFilters} className="btn btn-secondary">
            <i className="fas fa-times"></i>
            Clear Filters
          </button>
        </div>
      </div>

      {/* Applications Table */}
      {error && <div className="error-message">{error}</div>}
      
      <div className="applications-section">
        <div className="section-header">
          <h2>Applications ({filteredApplications.length})</h2>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="no-applications">
            <i className="fas fa-inbox"></i>
            <h3>No applications found</h3>
            <p>No applications match your current filters.</p>
          </div>
        ) : (
          <div className="applications-table">
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Type</th>
                    <th>Position</th>
                    <th>Status</th>
                    <th>Applied Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((application) => (
                    <tr key={application.id}>
                      <td>
                        <div className="applicant-info">
                          <div className="applicant-avatar">
                            {application.fullName.charAt(0).toUpperCase()}
                          </div>
                          <span>{application.fullName}</span>
                        </div>
                      </td>
                      <td>{application.email}</td>
                      <td>
                        <span className={`type-badge ${application.applicationType}`}>
                          <i className={`fas ${application.applicationType === 'intern' ? 'fa-graduation-cap' : 'fa-heart'}`}></i>
                          {application.applicationType}
                        </span>
                      </td>
                      <td>{application.position}</td>
                      <td>
                        <span 
                          className={`status-badge ${application.status}`}
                          style={{ '--status-color': getStatusColor(application.status) }}
                        >
                          {application.status}
                        </span>
                      </td>
                      <td>{formatDate(application.applicationDate)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => openModal(application)}
                            className="btn btn-sm btn-primary"
                            title="View Details"
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <select
                            value={application.status}
                            onChange={(e) => handleStatusUpdate(application.id, e.target.value)}
                            className="status-select"
                            title="Change Status"
                          >
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                          </select>
                          <button
                            onClick={() => handleDelete(application.id)}
                            className="btn btn-sm btn-danger"
                            title="Delete Application"
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Application Detail Modal */}
      {showModal && selectedApplication && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                <i className={`fas ${selectedApplication.applicationType === 'intern' ? 'fa-graduation-cap' : 'fa-heart'}`}></i>
                Application Details
              </h3>
              <button onClick={closeModal} className="modal-close">
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="application-details">
                <div className="detail-section">
                  <h4><i className="fas fa-user"></i> Personal Information</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Full Name:</label>
                      <span>{selectedApplication.fullName}</span>
                    </div>
                    <div className="detail-item">
                      <label>Email:</label>
                      <span>{selectedApplication.email}</span>
                    </div>
                    <div className="detail-item">
                      <label>Phone:</label>
                      <span>{selectedApplication.phone}</span>
                    </div>
                    <div className="detail-item">
                      <label>Application Type:</label>
                      <span className={`type-badge ${selectedApplication.applicationType}`}>
                        <i className={`fas ${selectedApplication.applicationType === 'intern' ? 'fa-graduation-cap' : 'fa-heart'}`}></i>
                        {selectedApplication.applicationType}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h4><i className="fas fa-briefcase"></i> Position Details</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Position:</label>
                      <span>{selectedApplication.position}</span>
                    </div>
                    <div className="detail-item">
                      <label>Available Start Date:</label>
                      <span>{selectedApplication.availableStartDate || 'Not specified'}</span>
                    </div>
                    <div className="detail-item">
                      <label>Preferred Duration:</label>
                      <span>{selectedApplication.preferredDuration || 'Not specified'}</span>
                    </div>
                    <div className="detail-item">
                      <label>Status:</label>
                      <span 
                        className={`status-badge ${selectedApplication.status}`}
                        style={{ '--status-color': getStatusColor(selectedApplication.status) }}
                      >
                        {selectedApplication.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h4><i className="fas fa-tools"></i> Experience & Skills</h4>
                  <div className="detail-item full-width">
                    <label>Experience:</label>
                    <div className="detail-text">
                      {selectedApplication.experience}
                    </div>
                  </div>
                  {selectedApplication.skills && (
                    <div className="detail-item full-width">
                      <label>Skills:</label>
                      <div className="detail-text">
                        {selectedApplication.skills}
                      </div>
                    </div>
                  )}
                </div>

                <div className="detail-section">
                  <h4><i className="fas fa-lightbulb"></i> Motivation</h4>
                  <div className="detail-item full-width">
                    <div className="detail-text">
                      {selectedApplication.motivation}
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h4><i className="fas fa-calendar"></i> Application Timeline</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Applied:</label>
                      <span>{formatDate(selectedApplication.applicationDate)}</span>
                    </div>
                    <div className="detail-item">
                      <label>Last Updated:</label>
                      <span>{formatDate(selectedApplication.updatedDate)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <div className="modal-actions">
                <select
                  value={selectedApplication.status}
                  onChange={(e) => handleStatusUpdate(selectedApplication.id, e.target.value)}
                  className="status-select-large"
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                <button
                  onClick={() => handleDelete(selectedApplication.id)}
                  className="btn btn-danger"
                >
                  <i className="fas fa-trash"></i>
                  Delete Application
                </button>
                <button onClick={closeModal} className="btn btn-secondary">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminView;
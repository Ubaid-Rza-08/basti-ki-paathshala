package com.ubaid.intern_volunteer_system.service;

import com.ubaid.intern_volunteer_system.model.Application;
import com.ubaid.intern_volunteer_system.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Map;
import java.util.HashMap;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    // Create a new application
    public Application createApplication(Application application) {
        // Check if email already exists
        Optional<Application> existingApplication = applicationRepository.findByEmail(application.getEmail());
        if (existingApplication.isPresent()) {
            throw new RuntimeException("An application with this email already exists");
        }

        application.setApplicationDate(LocalDateTime.now());
        application.setUpdatedDate(LocalDateTime.now());
        application.setStatus("pending");

        return applicationRepository.save(application);
    }

    // Get all applications
    public List<Application> getAllApplications() {
        return applicationRepository.findAllOrderByApplicationDateDesc();
    }

    // Get application by ID
    public Optional<Application> getApplicationById(String id) {
        return applicationRepository.findById(id);
    }

    // Get applications by type
    public List<Application> getApplicationsByType(String type) {
        return applicationRepository.findByApplicationType(type);
    }

    // Get applications by status
    public List<Application> getApplicationsByStatus(String status) {
        return applicationRepository.findByStatus(status);
    }

    // Update application status
    public Application updateApplicationStatus(String id, String status) {
        Optional<Application> applicationOpt = applicationRepository.findById(id);
        if (applicationOpt.isPresent()) {
            Application application = applicationOpt.get();
            application.setStatus(status);
            application.setUpdatedDate(LocalDateTime.now());
            return applicationRepository.save(application);
        }
        throw new RuntimeException("Application not found with id: " + id);
    }

    // Delete application
    public void deleteApplication(String id) {
        if (!applicationRepository.existsById(id)) {
            throw new RuntimeException("Application not found with id: " + id);
        }
        applicationRepository.deleteById(id);
    }

    // Search applications by name
    public List<Application> searchApplicationsByName(String name) {
        return applicationRepository.findByFullNameContainingIgnoreCase(name);
    }

    // Get application statistics
    public Map<String, Object> getApplicationStatistics() {
        Map<String, Object> stats = new HashMap<>();

        long totalApplications = applicationRepository.count();
        long pendingApplications = applicationRepository.countByStatus("pending");
        long approvedApplications = applicationRepository.countByStatus("approved");
        long rejectedApplications = applicationRepository.countByStatus("rejected");
        long internApplications = applicationRepository.countByApplicationType("intern");
        long volunteerApplications = applicationRepository.countByApplicationType("volunteer");

        stats.put("total", totalApplications);
        stats.put("pending", pendingApplications);
        stats.put("approved", approvedApplications);
        stats.put("rejected", rejectedApplications);
        stats.put("interns", internApplications);
        stats.put("volunteers", volunteerApplications);

        return stats;
    }

    // Get applications by type and status
    public List<Application> getApplicationsByTypeAndStatus(String type, String status) {
        return applicationRepository.findByApplicationTypeAndStatus(type, status);
    }

    // Update entire application
    public Application updateApplication(String id, Application updatedApplication) {
        Optional<Application> existingApplicationOpt = applicationRepository.findById(id);
        if (existingApplicationOpt.isPresent()) {
            Application existingApplication = existingApplicationOpt.get();

            // Update fields
            existingApplication.setFullName(updatedApplication.getFullName());
            existingApplication.setEmail(updatedApplication.getEmail());
            existingApplication.setPhone(updatedApplication.getPhone());
            existingApplication.setApplicationType(updatedApplication.getApplicationType());
            existingApplication.setPosition(updatedApplication.getPosition());
            existingApplication.setExperience(updatedApplication.getExperience());
            existingApplication.setMotivation(updatedApplication.getMotivation());
            existingApplication.setSkills(updatedApplication.getSkills());
            existingApplication.setAvailableStartDate(updatedApplication.getAvailableStartDate());
            existingApplication.setPreferredDuration(updatedApplication.getPreferredDuration());
            existingApplication.setUpdatedDate(LocalDateTime.now());

            return applicationRepository.save(existingApplication);
        }
        throw new RuntimeException("Application not found with id: " + id);
    }
}
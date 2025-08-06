package com.ubaid.intern_volunteer_system.model;


import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

@Document(collection = "applications")
public class Application {

    @Id
    private String id;

    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters")
    @Field("full_name")
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    private String email;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+]?[0-9\\s\\-\\(\\)]{10,15}$", message = "Please provide a valid phone number")
    private String phone;

    @NotBlank(message = "Application type is required")
    @Field("application_type")
    private String applicationType; // "intern" or "volunteer"

    @NotBlank(message = "Position is required")
    private String position;

    @NotBlank(message = "Experience is required")
    @Size(min = 10, max = 1000, message = "Experience must be between 10 and 1000 characters")
    private String experience;

    @NotBlank(message = "Motivation is required")
    @Size(min = 10, max = 1000, message = "Motivation must be between 10 and 1000 characters")
    private String motivation;

    private String skills;

    @Field("available_start_date")
    private String availableStartDate;

    @Field("preferred_duration")
    private String preferredDuration;

    private String status = "pending"; // pending, approved, rejected

    @Field("application_date")
    private LocalDateTime applicationDate;

    @Field("updated_date")
    private LocalDateTime updatedDate;

    // Constructors
    public Application() {
        this.applicationDate = LocalDateTime.now();
        this.updatedDate = LocalDateTime.now();
    }

    public Application(String fullName, String email, String phone, String applicationType,
                       String position, String experience, String motivation) {
        this();
        this.fullName = fullName;
        this.email = email;
        this.phone = phone;
        this.applicationType = applicationType;
        this.position = position;
        this.experience = experience;
        this.motivation = motivation;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getApplicationType() { return applicationType; }
    public void setApplicationType(String applicationType) { this.applicationType = applicationType; }

    public String getPosition() { return position; }
    public void setPosition(String position) { this.position = position; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }

    public String getMotivation() { return motivation; }
    public void setMotivation(String motivation) { this.motivation = motivation; }

    public String getSkills() { return skills; }
    public void setSkills(String skills) { this.skills = skills; }

    public String getAvailableStartDate() { return availableStartDate; }
    public void setAvailableStartDate(String availableStartDate) { this.availableStartDate = availableStartDate; }

    public String getPreferredDuration() { return preferredDuration; }
    public void setPreferredDuration(String preferredDuration) { this.preferredDuration = preferredDuration; }

    public String getStatus() { return status; }
    public void setStatus(String status) {
        this.status = status;
        this.updatedDate = LocalDateTime.now();
    }

    public LocalDateTime getApplicationDate() { return applicationDate; }
    public void setApplicationDate(LocalDateTime applicationDate) { this.applicationDate = applicationDate; }

    public LocalDateTime getUpdatedDate() { return updatedDate; }
    public void setUpdatedDate(LocalDateTime updatedDate) { this.updatedDate = updatedDate; }

    @Override
    public String toString() {
        return "Application{" +
                "id='" + id + '\'' +
                ", fullName='" + fullName + '\'' +
                ", email='" + email + '\'' +
                ", applicationType='" + applicationType + '\'' +
                ", position='" + position + '\'' +
                ", status='" + status + '\'' +
                ", applicationDate=" + applicationDate +
                '}';
    }
}

package com.ubaid.intern_volunteer_system.repository;

import com.ubaid.intern_volunteer_system.model.Application;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends MongoRepository<Application, String> {

    // Find by application type
    List<Application> findByApplicationType(String applicationType);

    // Find by status
    List<Application> findByStatus(String status);

    // Find by application type and status
    List<Application> findByApplicationTypeAndStatus(String applicationType, String status);

    // Find by email
    Optional<Application> findByEmail(String email);

    // Find by position
    List<Application> findByPosition(String position);

    // Custom query to search by name (case insensitive)
    @Query("{'full_name': {$regex: ?0, $options: 'i'}}")
    List<Application> findByFullNameContainingIgnoreCase(String name);

    // Count by status
    long countByStatus(String status);

    // Count by application type
    long countByApplicationType(String applicationType);

    // Find recent applications (you can modify the date logic as needed)
    @Query(value = "{}", sort = "{'application_date': -1}")
    List<Application> findAllOrderByApplicationDateDesc();
}

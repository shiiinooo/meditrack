package com.meditrack.api.device;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface MedicalDeviceRepository extends JpaRepository<MedicalDevice, Long> {
    Optional<MedicalDevice> findByCode(String code);
    List<MedicalDevice> findByDepartment_Id(Long departmentId);
    List<MedicalDevice> findByCategory_Id(Long categoryId);
    List<MedicalDevice> findByNameContainingIgnoreCase(String name);
    Page<MedicalDevice> findAll(Pageable pageable);
    Page<MedicalDevice> findByDepartment_Id(Long departmentId, Pageable pageable);
    Page<MedicalDevice> findByNameContainingIgnoreCase(String name, Pageable pageable);
    List<MedicalDevice> findTop5ByNameContainingIgnoreCase(String name);
}

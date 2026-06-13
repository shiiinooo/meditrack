package com.meditrack.api.department;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
    Optional<Department> findByCode(String code);
    boolean existsByName(String name);
    Page<Department> findAll(Pageable pageable);
    List<Department> findByNameContainingIgnoreCase(String name);
}

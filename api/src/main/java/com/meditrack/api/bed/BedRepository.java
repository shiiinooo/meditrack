package com.meditrack.api.bed;

import com.meditrack.api.common.BedStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface BedRepository extends JpaRepository<Bed, Long> {
    Optional<Bed> findByCode(String code);
    List<Bed> findByDepartment_Id(Long departmentId);
    List<Bed> findByRoom_Id(Long roomId);
    List<Bed> findByStatus(BedStatus status);
    Page<Bed> findAll(Pageable pageable);
    Page<Bed> findByDepartment_Id(Long departmentId, Pageable pageable);
    Page<Bed> findByRoom_Id(Long roomId, Pageable pageable);
    long countByStatus(BedStatus status);
    long countByDepartment_IdAndStatus(Long departmentId, BedStatus status);
    long countByDepartment_Id(Long departmentId);
    List<Bed> findByCodeContainingIgnoreCase(String code);
}

package com.meditrack.api.admission;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AdmissionRepository extends JpaRepository<Admission, Long> {
    Optional<Admission> findByCode(String code);
    Optional<Admission> findByBed_Id(Long bedId);
    List<Admission> findByCheckOutDateBefore(LocalDate date);
    Page<Admission> findAll(Pageable pageable);
}

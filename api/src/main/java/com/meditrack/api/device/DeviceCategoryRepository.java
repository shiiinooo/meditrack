package com.meditrack.api.device;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface DeviceCategoryRepository extends JpaRepository<DeviceCategory, Long> {
    Optional<DeviceCategory> findByCode(String code);
    Page<DeviceCategory> findAll(Pageable pageable);
}

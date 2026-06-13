package com.meditrack.api.room;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface RoomRepository extends JpaRepository<Room, Long> {
    Optional<Room> findByCode(String code);
    List<Room> findByDepartment_Id(Long departmentId);
    Page<Room> findAll(Pageable pageable);
    Page<Room> findByDepartment_Id(Long departmentId, Pageable pageable);
    List<Room> findByNameContainingIgnoreCase(String name);
}

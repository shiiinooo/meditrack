package com.meditrack.api.room;

import com.meditrack.api.common.PageResponse;
import com.meditrack.api.department.Department;
import com.meditrack.api.department.DepartmentRepository;
import com.meditrack.api.room.dto.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class RoomService {

    private final RoomRepository roomRepository;
    private final DepartmentRepository departmentRepository;

    public PageResponse<RoomResponse> findAll(Pageable pageable) {
        return PageResponse.from(roomRepository.findAll(pageable).map(this::toResponse));
    }

    public PageResponse<RoomResponse> findByDepartment(Long departmentId, Pageable pageable) {
        return PageResponse.from(
            roomRepository.findByDepartment_Id(departmentId, pageable).map(this::toResponse)
        );
    }

    public RoomResponse create(CreateRoomRequest request) {
        Department dept = departmentRepository.findById(request.departmentId())
            .orElseThrow(() -> new IllegalArgumentException("Department not found"));

        long count = roomRepository.count();
        Room room = new Room();
        room.setCode("RM" + String.format("%03d", count + 1));
        room.setName(request.name());
        room.setRoomType(request.roomType());
        room.setCapacity(request.capacity());
        room.setDepartment(dept);

        log.info("Created room: {}", room.getCode());
        return toResponse(roomRepository.save(room));
    }

    public void delete(String code) {
        Room room = roomRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("Room not found: " + code));
        roomRepository.delete(room);
        log.info("Deleted room: {}", code);
    }

    private RoomResponse toResponse(Room r) {
        return new RoomResponse(
            r.getId(), r.getCode(), r.getName(),
            r.getRoomType(), r.getCapacity(),
            r.getDepartment().getId(), r.getDepartment().getName()
        );
    }
}

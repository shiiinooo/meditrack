package com.meditrack.api.bed;

import com.meditrack.api.bed.dto.*;
import com.meditrack.api.common.PageResponse;
import com.meditrack.api.department.Department;
import com.meditrack.api.department.DepartmentRepository;
import com.meditrack.api.room.Room;
import com.meditrack.api.room.RoomRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class BedService {

    private final BedRepository bedRepository;
    private final DepartmentRepository departmentRepository;
    private final RoomRepository roomRepository;

    public PageResponse<BedResponse> findAll(Pageable pageable) {
        return PageResponse.from(bedRepository.findAll(pageable).map(this::toResponse));
    }

    public PageResponse<BedResponse> findByDepartment(Long departmentId, Pageable pageable) {
        return PageResponse.from(
            bedRepository.findByDepartment_Id(departmentId, pageable).map(this::toResponse)
        );
    }

    public PageResponse<BedResponse> findByRoom(Long roomId, Pageable pageable) {
        return PageResponse.from(
            bedRepository.findByRoom_Id(roomId, pageable).map(this::toResponse)
        );
    }

    public BedResponse create(CreateBedRequest request) {
        Department dept = departmentRepository.findById(request.departmentId())
            .orElseThrow(() -> new IllegalArgumentException("Department not found"));

        long count = bedRepository.count();
        Bed bed = new Bed();
        bed.setCode("BD" + String.format("%03d", count + 1));
        bed.setBedType(request.bedType());
        bed.setDepartment(dept);

        if (request.roomId() != null) {
            Room room = roomRepository.findById(request.roomId())
                .orElseThrow(() -> new IllegalArgumentException("Room not found"));
            bed.setRoom(room);
        }

        log.info("Created bed: {}", bed.getCode());
        return toResponse(bedRepository.save(bed));
    }

    public BedResponse updateStatus(String code, UpdateBedStatusRequest request) {
        Bed bed = bedRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("Bed not found: " + code));
        bed.setStatus(request.status());
        return toResponse(bedRepository.save(bed));
    }

    public void delete(String code) {
        Bed bed = bedRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("Bed not found: " + code));
        bedRepository.delete(bed);
        log.info("Deleted bed: {}", code);
    }

    private BedResponse toResponse(Bed b) {
        return new BedResponse(
            b.getId(), b.getCode(),
            b.getBedType(), b.getStatus(), b.getPhysicalCondition(),
            b.getRoom() != null ? b.getRoom().getId() : null,
            b.getRoom() != null ? b.getRoom().getName() : null,
            b.getDepartment().getId(), b.getDepartment().getName()
        );
    }
}

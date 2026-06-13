package com.meditrack.api.search;

import com.meditrack.api.bed.BedRepository;
import com.meditrack.api.bed.dto.BedResponse;
import com.meditrack.api.department.DepartmentRepository;
import com.meditrack.api.department.dto.DepartmentResponse;
import com.meditrack.api.device.MedicalDeviceRepository;
import com.meditrack.api.device.dto.MedicalDeviceResponse;
import com.meditrack.api.room.RoomRepository;
import com.meditrack.api.room.dto.RoomResponse;
import com.meditrack.api.search.dto.SearchResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SearchService {

    private final DepartmentRepository departmentRepository;
    private final BedRepository bedRepository;
    private final RoomRepository roomRepository;
    private final MedicalDeviceRepository deviceRepository;

    public SearchResponse search(String query) {
        List<DepartmentResponse> departments = departmentRepository
            .findByNameContainingIgnoreCase(query)
            .stream()
            .limit(5)
            .map(d -> new DepartmentResponse(d.getId(), d.getCode(), d.getName()))
            .toList();

        List<BedResponse> beds = bedRepository
            .findByCodeContainingIgnoreCase(query)
            .stream()
            .limit(5)
            .map(b -> new BedResponse(
                b.getId(), b.getCode(),
                b.getBedType(), b.getStatus(), b.getPhysicalCondition(),
                b.getRoom() != null ? b.getRoom().getId() : null,
                b.getRoom() != null ? b.getRoom().getName() : null,
                b.getDepartment().getId(), b.getDepartment().getName()
            ))
            .toList();

        List<RoomResponse> rooms = roomRepository
            .findByNameContainingIgnoreCase(query)
            .stream()
            .limit(5)
            .map(r -> new RoomResponse(
                r.getId(), r.getCode(), r.getName(),
                r.getRoomType(), r.getCapacity(),
                r.getDepartment().getId(), r.getDepartment().getName()
            ))
            .toList();

        List<MedicalDeviceResponse> devices = deviceRepository
            .findTop5ByNameContainingIgnoreCase(query)
            .stream()
            .map(d -> new MedicalDeviceResponse(
                d.getId(), d.getCode(), d.getName(), d.getStock(),
                d.getCategory().getId(), d.getCategory().getName(),
                d.getDepartment().getId(), d.getDepartment().getName()
            ))
            .toList();

        return new SearchResponse(departments, beds, rooms, devices);
    }
}

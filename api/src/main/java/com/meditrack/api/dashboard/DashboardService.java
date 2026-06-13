package com.meditrack.api.dashboard;

import com.meditrack.api.admission.AdmissionRepository;
import com.meditrack.api.bed.BedRepository;
import com.meditrack.api.common.BedStatus;
import com.meditrack.api.dashboard.dto.DashboardStatsResponse;
import com.meditrack.api.dashboard.dto.DepartmentBedStats;
import com.meditrack.api.department.Department;
import com.meditrack.api.department.DepartmentRepository;
import com.meditrack.api.device.MedicalDeviceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private final BedRepository bedRepository;
    private final MedicalDeviceRepository deviceRepository;
    private final DepartmentRepository departmentRepository;
    private final AdmissionRepository admissionRepository;

    public DashboardStatsResponse getStats() {
        long totalBeds = bedRepository.count();
        long availableBeds = bedRepository.countByStatus(BedStatus.AVAILABLE);
        long occupiedBeds = bedRepository.countByStatus(BedStatus.OCCUPIED);
        double occupancyRate = totalBeds > 0 ? (occupiedBeds * 100.0) / totalBeds : 0.0;

        long totalDevices = deviceRepository.count();
        long totalDepartments = departmentRepository.count();
        long totalAdmissions = admissionRepository.count();

        List<Department> departments = departmentRepository.findAll();
        List<DepartmentBedStats> bedsByDepartment = departments.stream()
            .map(dept -> {
                long total = bedRepository.countByDepartment_Id(dept.getId());
                long available = bedRepository.countByDepartment_IdAndStatus(dept.getId(), BedStatus.AVAILABLE);
                long occupied = bedRepository.countByDepartment_IdAndStatus(dept.getId(), BedStatus.OCCUPIED);
                return new DepartmentBedStats(dept.getName(), total, available, occupied);
            })
            .filter(s -> s.total() > 0)
            .toList();

        return new DashboardStatsResponse(
            totalBeds, availableBeds, occupiedBeds,
            Math.round(occupancyRate * 10.0) / 10.0,
            totalDevices, totalDepartments, totalAdmissions,
            bedsByDepartment
        );
    }
}

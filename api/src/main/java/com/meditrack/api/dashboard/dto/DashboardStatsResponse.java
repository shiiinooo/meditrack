package com.meditrack.api.dashboard.dto;

import java.util.List;

public record DashboardStatsResponse(
    long totalBeds,
    long availableBeds,
    long occupiedBeds,
    double occupancyRate,
    long totalDevices,
    long totalDepartments,
    long totalAdmissions,
    List<DepartmentBedStats> bedsByDepartment
) {}

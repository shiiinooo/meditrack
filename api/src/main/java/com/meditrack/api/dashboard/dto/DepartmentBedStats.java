package com.meditrack.api.dashboard.dto;

public record DepartmentBedStats(
    String departmentName,
    long total,
    long available,
    long occupied
) {}

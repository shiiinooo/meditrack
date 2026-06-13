package com.meditrack.api.device.dto;
public record MedicalDeviceResponse(
    Long id, String code, String name, int stock,
    Long categoryId, String categoryName,
    Long departmentId, String departmentName
) {}
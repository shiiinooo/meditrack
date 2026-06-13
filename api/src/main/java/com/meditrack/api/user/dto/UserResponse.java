package com.meditrack.api.user.dto;

public record UserResponse(
    Long id,
    String code,
    String firstName,
    String lastName,
    String email,
    String phone,
    String role,
    String departmentName
) {}

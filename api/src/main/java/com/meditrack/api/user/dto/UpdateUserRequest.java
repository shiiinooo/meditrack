package com.meditrack.api.user.dto;

public record UpdateUserRequest(
    String firstName,
    String lastName,
    String email,
    String phone,
    Long departmentId
) {}

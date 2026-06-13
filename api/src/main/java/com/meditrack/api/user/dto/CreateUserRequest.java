package com.meditrack.api.user.dto;

import jakarta.validation.constraints.*;

public record CreateUserRequest(
    @NotBlank String firstName,
    @NotBlank String lastName,
    @NotBlank @Email String email,
    @NotBlank @Size(min = 8) String password,
    @NotBlank String roleCode,
    Long departmentId
) {}

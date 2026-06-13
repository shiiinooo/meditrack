package com.meditrack.api.department.dto;

import jakarta.validation.constraints.NotBlank;

public record CreateDepartmentRequest(
    @NotBlank String name
) {}
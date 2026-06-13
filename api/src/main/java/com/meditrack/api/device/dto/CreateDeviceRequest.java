package com.meditrack.api.device.dto;
import jakarta.validation.constraints.*;
public record CreateDeviceRequest(
    @NotBlank String name,
    @Min(0) int stock,
    @NotNull Long categoryId,
    @NotNull Long departmentId
) {}
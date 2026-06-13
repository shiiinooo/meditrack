package com.meditrack.api.device.dto;
import jakarta.validation.constraints.NotBlank;
public record CreateCategoryRequest(@NotBlank String name) {}
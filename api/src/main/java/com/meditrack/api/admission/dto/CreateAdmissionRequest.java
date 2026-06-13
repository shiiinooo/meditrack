package com.meditrack.api.admission.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

@ValidDateRange
public record CreateAdmissionRequest(
    @NotBlank String patientName,
    @NotBlank String bedCode,
    @NotNull LocalDate checkInDate,
    @NotNull LocalDate checkOutDate
) {}

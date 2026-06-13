package com.meditrack.api.admission.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record UpdateAdmissionRequest(@NotNull LocalDate checkOutDate) {}
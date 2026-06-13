package com.meditrack.api.bed.dto;

import com.meditrack.api.common.BedStatus;
import jakarta.validation.constraints.NotNull;

public record UpdateBedStatusRequest(@NotNull BedStatus status) {}
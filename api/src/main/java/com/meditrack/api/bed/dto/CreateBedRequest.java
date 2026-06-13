package com.meditrack.api.bed.dto;

import com.meditrack.api.common.BedType;
import jakarta.validation.constraints.*;

public record CreateBedRequest(
    @NotNull BedType bedType,
    @NotNull Long departmentId,
    Long roomId
) {}
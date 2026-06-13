package com.meditrack.api.bed.dto;

import com.meditrack.api.common.*;

public record BedResponse(
    Long id, String code,
    BedType bedType, BedStatus status,
    PhysicalCondition physicalCondition,
    Long roomId, String roomName,
    Long departmentId, String departmentName
) {}
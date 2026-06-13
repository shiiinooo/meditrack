package com.meditrack.api.room.dto;

import com.meditrack.api.common.RoomType;
import jakarta.validation.constraints.*;

public record CreateRoomRequest(
    @NotBlank String name,
    @NotNull RoomType roomType,
    @Min(1) int capacity,
    @NotNull Long departmentId
) {}

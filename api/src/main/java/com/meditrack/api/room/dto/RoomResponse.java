package com.meditrack.api.room.dto;

import com.meditrack.api.common.RoomType;

public record RoomResponse(
    Long id, String code, String name,
    RoomType roomType, int capacity,
    Long departmentId, String departmentName
) {}
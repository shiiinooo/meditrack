package com.meditrack.api.search.dto;

import com.meditrack.api.bed.dto.BedResponse;
import com.meditrack.api.department.dto.DepartmentResponse;
import com.meditrack.api.device.dto.MedicalDeviceResponse;
import com.meditrack.api.room.dto.RoomResponse;

import java.util.List;

public record SearchResponse(
    List<DepartmentResponse> departments,
    List<BedResponse> beds,
    List<RoomResponse> rooms,
    List<MedicalDeviceResponse> devices
) {}

package com.meditrack.api.admission.dto;

import java.time.LocalDate;

public record AdmissionResponse(
    Long id, String code,
    String patientName,
    LocalDate checkInDate,
    LocalDate checkOutDate,
    Long bedId, String bedCode,
    String departmentName
) {}
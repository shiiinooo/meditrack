package com.meditrack.api.admission.dto;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class DateRangeValidator implements ConstraintValidator<ValidDateRange, CreateAdmissionRequest> {
    @Override
    public boolean isValid(CreateAdmissionRequest request, ConstraintValidatorContext context) {
        if (request.checkInDate() == null || request.checkOutDate() == null) return true;
        return request.checkOutDate().isAfter(request.checkInDate());
    }
}

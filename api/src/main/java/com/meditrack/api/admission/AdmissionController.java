package com.meditrack.api.admission;

import com.meditrack.api.admission.dto.*;
import com.meditrack.api.common.PageResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admissions")
@RequiredArgsConstructor
@Tag(name = "Admissions")
public class AdmissionController {

    private final AdmissionService admissionService;

    @GetMapping
    public PageResponse<AdmissionResponse> getAll(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        return admissionService.findAll(PageRequest.of(page, size));
    }

    @PostMapping
    public ResponseEntity<AdmissionResponse> create(@Valid @RequestBody CreateAdmissionRequest request) {
        return ResponseEntity.status(201).body(admissionService.create(request));
    }

    @PatchMapping("/{code}")
    public AdmissionResponse update(@PathVariable String code,
                                    @Valid @RequestBody UpdateAdmissionRequest request) {
        return admissionService.update(code, request);
    }

    @DeleteMapping("/{code}/discharge")
    public ResponseEntity<Void> discharge(@PathVariable String code) {
        admissionService.discharge(code);
        return ResponseEntity.noContent().build();
    }
}

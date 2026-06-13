package com.meditrack.api.bed;

import com.meditrack.api.bed.dto.*;
import com.meditrack.api.common.PageResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/beds")
@RequiredArgsConstructor
@Tag(name = "Beds")
public class BedController {

    private final BedService bedService;

    @GetMapping
    public PageResponse<BedResponse> getAll(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) Long departmentId,
        @RequestParam(required = false) Long roomId
    ) {
        PageRequest pageable = PageRequest.of(page, size);
        if (departmentId != null) return bedService.findByDepartment(departmentId, pageable);
        if (roomId != null) return bedService.findByRoom(roomId, pageable);
        return bedService.findAll(pageable);
    }

    @PostMapping
    public ResponseEntity<BedResponse> create(@Valid @RequestBody CreateBedRequest request) {
        return ResponseEntity.status(201).body(bedService.create(request));
    }

    @PatchMapping("/{code}/status")
    public BedResponse updateStatus(@PathVariable String code,
                                    @Valid @RequestBody UpdateBedStatusRequest request) {
        return bedService.updateStatus(code, request);
    }

    @DeleteMapping("/{code}")
    public ResponseEntity<Void> delete(@PathVariable String code) {
        bedService.delete(code);
        return ResponseEntity.noContent().build();
    }
}

package com.meditrack.api.device;

import com.meditrack.api.common.PageResponse;
import com.meditrack.api.device.dto.*;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@Tag(name = "Devices")
public class DeviceController {

    private final DeviceService deviceService;

    @GetMapping("/device-categories")
    public PageResponse<DeviceCategoryResponse> getAllCategories(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        return deviceService.findAllCategories(PageRequest.of(page, size));
    }

    @PostMapping("/device-categories")
    public ResponseEntity<DeviceCategoryResponse> createCategory(
            @Valid @RequestBody CreateCategoryRequest request) {
        return ResponseEntity.status(201).body(deviceService.createCategory(request));
    }

    @DeleteMapping("/device-categories/{code}")
    public ResponseEntity<Void> deleteCategory(@PathVariable String code) {
        deviceService.deleteCategory(code);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/medical-devices")
    public PageResponse<MedicalDeviceResponse> getAllDevices(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) Long departmentId,
        @RequestParam(required = false) String search
    ) {
        PageRequest pageable = PageRequest.of(page, size);
        if (departmentId != null) return deviceService.findByDepartment(departmentId, pageable);
        if (search != null && !search.isBlank()) return deviceService.search(search, pageable);
        return deviceService.findAllDevices(pageable);
    }

    @PostMapping("/medical-devices")
    public ResponseEntity<MedicalDeviceResponse> createDevice(
            @Valid @RequestBody CreateDeviceRequest request) {
        return ResponseEntity.status(201).body(deviceService.createDevice(request));
    }

    @DeleteMapping("/medical-devices/{code}")
    public ResponseEntity<Void> deleteDevice(@PathVariable String code) {
        deviceService.deleteDevice(code);
        return ResponseEntity.noContent().build();
    }
}

package com.meditrack.api.device;

import com.meditrack.api.common.PageResponse;
import com.meditrack.api.department.Department;
import com.meditrack.api.department.DepartmentRepository;
import com.meditrack.api.device.dto.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class DeviceService {

    private final MedicalDeviceRepository deviceRepository;
    private final DeviceCategoryRepository categoryRepository;
    private final DepartmentRepository departmentRepository;

    public PageResponse<DeviceCategoryResponse> findAllCategories(Pageable pageable) {
        return PageResponse.from(
            categoryRepository.findAll(pageable)
                .map(c -> new DeviceCategoryResponse(c.getId(), c.getCode(), c.getName()))
        );
    }

    public DeviceCategoryResponse createCategory(CreateCategoryRequest request) {
        long count = categoryRepository.count();
        DeviceCategory cat = new DeviceCategory();
        cat.setCode("DC" + String.format("%03d", count + 1));
        cat.setName(request.name());
        DeviceCategory saved = categoryRepository.save(cat);
        log.info("Created device category: {}", saved.getCode());
        return new DeviceCategoryResponse(saved.getId(), saved.getCode(), saved.getName());
    }

    public void deleteCategory(String code) {
        DeviceCategory cat = categoryRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("Category not found: " + code));
        categoryRepository.delete(cat);
        log.info("Deleted device category: {}", code);
    }

    public PageResponse<MedicalDeviceResponse> findAllDevices(Pageable pageable) {
        return PageResponse.from(deviceRepository.findAll(pageable).map(this::toResponse));
    }

    public PageResponse<MedicalDeviceResponse> findByDepartment(Long departmentId, Pageable pageable) {
        return PageResponse.from(
            deviceRepository.findByDepartment_Id(departmentId, pageable).map(this::toResponse)
        );
    }

    public PageResponse<MedicalDeviceResponse> search(String name, Pageable pageable) {
        return PageResponse.from(
            deviceRepository.findByNameContainingIgnoreCase(name, pageable).map(this::toResponse)
        );
    }

    public MedicalDeviceResponse createDevice(CreateDeviceRequest request) {
        DeviceCategory cat = categoryRepository.findById(request.categoryId())
            .orElseThrow(() -> new IllegalArgumentException("Category not found"));
        Department dept = departmentRepository.findById(request.departmentId())
            .orElseThrow(() -> new IllegalArgumentException("Department not found"));

        long count = deviceRepository.count();
        MedicalDevice device = new MedicalDevice();
        device.setCode("MD" + String.format("%03d", count + 1));
        device.setName(request.name());
        device.setStock(request.stock());
        device.setCategory(cat);
        device.setDepartment(dept);

        log.info("Created medical device: {}", device.getCode());
        return toResponse(deviceRepository.save(device));
    }

    public void deleteDevice(String code) {
        MedicalDevice device = deviceRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("Device not found: " + code));
        deviceRepository.delete(device);
        log.info("Deleted medical device: {}", code);
    }

    private MedicalDeviceResponse toResponse(MedicalDevice d) {
        return new MedicalDeviceResponse(
            d.getId(), d.getCode(), d.getName(), d.getStock(),
            d.getCategory().getId(), d.getCategory().getName(),
            d.getDepartment().getId(), d.getDepartment().getName()
        );
    }
}

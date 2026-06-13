package com.meditrack.api.department;

import com.meditrack.api.common.PageResponse;
import com.meditrack.api.department.dto.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public PageResponse<DepartmentResponse> findAll(Pageable pageable) {
        return PageResponse.from(
            departmentRepository.findAll(pageable)
                .map(d -> new DepartmentResponse(d.getId(), d.getCode(), d.getName()))
        );
    }

    public DepartmentResponse create(CreateDepartmentRequest request) {
        if (departmentRepository.existsByName(request.name())) {
            throw new IllegalArgumentException("Department already exists: " + request.name());
        }
        long count = departmentRepository.count();
        Department dept = new Department();
        dept.setCode("DP" + String.format("%03d", count + 1));
        dept.setName(request.name());
        Department saved = departmentRepository.save(dept);
        log.info("Created department: {}", saved.getCode());
        return new DepartmentResponse(saved.getId(), saved.getCode(), saved.getName());
    }

    public void delete(String code) {
        Department dept = departmentRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("Department not found: " + code));
        departmentRepository.delete(dept);
        log.info("Deleted department: {}", code);
    }
}

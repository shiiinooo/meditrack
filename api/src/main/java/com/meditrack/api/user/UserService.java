package com.meditrack.api.user;

import com.meditrack.api.common.PageResponse;
import com.meditrack.api.department.Department;
import com.meditrack.api.department.DepartmentRepository;
import com.meditrack.api.user.dto.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class UserService {

    private final AppUserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder passwordEncoder;

    public PageResponse<UserResponse> findAll(Pageable pageable) {
        return PageResponse.from(userRepository.findAll(pageable).map(this::toResponse));
    }

    public UserResponse findByCode(String code) {
        return toResponse(userRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("User not found: " + code)));
    }

    public UserResponse create(CreateUserRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Email already in use: " + request.email());
        }
        Role role = roleRepository.findByCode(request.roleCode())
            .orElseThrow(() -> new IllegalArgumentException("Role not found: " + request.roleCode()));

        long count = userRepository.count();
        AppUser user = new AppUser();
        user.setCode("UA" + String.format("%03d", count + 1));
        user.setFirstName(request.firstName());
        user.setLastName(request.lastName());
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole(role);

        if (request.departmentId() != null) {
            Department dept = departmentRepository.findById(request.departmentId())
                .orElseThrow(() -> new IllegalArgumentException("Department not found"));
            user.setDepartment(dept);
        }

        log.info("Created user: {}", user.getCode());
        return toResponse(userRepository.save(user));
    }

    public UserResponse update(String code, UpdateUserRequest request) {
        AppUser user = userRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("User not found: " + code));

        if (request.firstName() != null) user.setFirstName(request.firstName());
        if (request.lastName() != null) user.setLastName(request.lastName());
        if (request.email() != null) user.setEmail(request.email());
        if (request.phone() != null) user.setPhone(request.phone());

        if (request.departmentId() != null) {
            Department dept = departmentRepository.findById(request.departmentId())
                .orElseThrow(() -> new IllegalArgumentException("Department not found"));
            user.setDepartment(dept);
        }

        log.info("Updated user: {}", code);
        return toResponse(userRepository.save(user));
    }

    public void delete(String code) {
        AppUser user = userRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("User not found: " + code));
        userRepository.delete(user);
        log.info("Deleted user: {}", code);
    }

    public void changePassword(String code, com.meditrack.api.user.dto.ChangePasswordRequest request) {
        AppUser user = userRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("User not found: " + code));

        if (!passwordEncoder.matches(request.currentPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(request.newPassword()));
        userRepository.save(user);
        log.info("Password changed for user: {}", code);
    }

    private UserResponse toResponse(AppUser u) {
        return new UserResponse(
            u.getId(), u.getCode(),
            u.getFirstName(), u.getLastName(),
            u.getEmail(), u.getPhone(),
            u.getRole().getName(),
            u.getDepartment() != null ? u.getDepartment().getName() : null
        );
    }
}

package com.meditrack.api.user;

import com.meditrack.api.common.PageResponse;
import com.meditrack.api.user.dto.*;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
@Tag(name = "Users")
public class UserController {

    private final UserService userService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public PageResponse<UserResponse> getAll(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        return userService.findAll(PageRequest.of(page, size));
    }

    @GetMapping("/{code}")
    @PreAuthorize("hasRole('ADMIN')")
    public UserResponse getByCode(@PathVariable String code) {
        return userService.findByCode(code);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserResponse> create(@Valid @RequestBody CreateUserRequest request) {
        return ResponseEntity.status(201).body(userService.create(request));
    }

    @PutMapping("/{code}")
    @PreAuthorize("hasRole('ADMIN')")
    public UserResponse update(@PathVariable String code,
                               @RequestBody UpdateUserRequest request) {
        return userService.update(code, request);
    }

    @DeleteMapping("/{code}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable String code) {
        userService.delete(code);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{code}/password")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> changePassword(@PathVariable String code,
                                               @Valid @RequestBody ChangePasswordRequest request) {
        userService.changePassword(code, request);
        return ResponseEntity.noContent().build();
    }
}

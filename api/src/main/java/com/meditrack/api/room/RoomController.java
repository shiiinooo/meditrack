package com.meditrack.api.room;

import com.meditrack.api.common.PageResponse;
import com.meditrack.api.room.dto.*;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/rooms")
@RequiredArgsConstructor
@Tag(name = "Rooms")
public class RoomController {

    private final RoomService roomService;

    @GetMapping
    public PageResponse<RoomResponse> getAll(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) Long departmentId
    ) {
        PageRequest pageable = PageRequest.of(page, size);
        if (departmentId != null) return roomService.findByDepartment(departmentId, pageable);
        return roomService.findAll(pageable);
    }

    @PostMapping
    public ResponseEntity<RoomResponse> create(@Valid @RequestBody CreateRoomRequest request) {
        return ResponseEntity.status(201).body(roomService.create(request));
    }

    @DeleteMapping("/{code}")
    public ResponseEntity<Void> delete(@PathVariable String code) {
        roomService.delete(code);
        return ResponseEntity.noContent().build();
    }
}

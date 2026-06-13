package com.meditrack.api.room;

import com.meditrack.api.common.BaseEntity;
import com.meditrack.api.common.RoomType;
import com.meditrack.api.department.Department;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "room")
@Getter @Setter
@NoArgsConstructor
public class Room extends BaseEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String code;
    private String name;

    @Enumerated(EnumType.STRING)
    private RoomType roomType;

    private int capacity;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;
}

package com.meditrack.api.bed;

import com.meditrack.api.common.*;
import com.meditrack.api.department.Department;
import com.meditrack.api.room.Room;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "bed")
@Getter @Setter
@NoArgsConstructor
public class Bed extends BaseEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String code;

    @Enumerated(EnumType.STRING)
    private BedType bedType;

    @Enumerated(EnumType.STRING)
    private BedStatus status = BedStatus.AVAILABLE;

    @Enumerated(EnumType.STRING)
    private PhysicalCondition physicalCondition = PhysicalCondition.GOOD;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id")
    private Room room;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;
}

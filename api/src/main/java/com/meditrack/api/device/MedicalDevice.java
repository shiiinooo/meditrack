package com.meditrack.api.device;

import com.meditrack.api.common.BaseEntity;
import com.meditrack.api.department.Department;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "medical_device")
@Getter @Setter
@NoArgsConstructor
public class MedicalDevice extends BaseEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String code;
    private String name;
    private int stock;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private DeviceCategory category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;
}

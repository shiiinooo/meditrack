package com.meditrack.api.device;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "device_category")
@Getter @Setter
@NoArgsConstructor
public class DeviceCategory {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String code;
    private String name;
}
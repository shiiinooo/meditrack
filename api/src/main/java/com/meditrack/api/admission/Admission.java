package com.meditrack.api.admission;

import com.meditrack.api.bed.Bed;
import com.meditrack.api.common.BaseEntity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "admission")
@Getter @Setter
@NoArgsConstructor
public class Admission extends BaseEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String code;
    private String patientName;
    private LocalDate checkInDate;
    private LocalDate checkOutDate;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "bed_id")
    private Bed bed;
}

package com.meditrack.api.admission;

import com.meditrack.api.admission.dto.*;
import com.meditrack.api.bed.Bed;
import com.meditrack.api.bed.BedRepository;
import com.meditrack.api.common.BedStatus;
import com.meditrack.api.common.PageResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class AdmissionService {

    private final AdmissionRepository admissionRepository;
    private final BedRepository bedRepository;

    public PageResponse<AdmissionResponse> findAll(Pageable pageable) {
        return PageResponse.from(admissionRepository.findAll(pageable).map(this::toResponse));
    }

    public AdmissionResponse create(CreateAdmissionRequest request) {
        Bed bed = bedRepository.findByCode(request.bedCode())
            .orElseThrow(() -> new IllegalArgumentException("Bed not found: " + request.bedCode()));

        if (bed.getStatus() == BedStatus.OCCUPIED) {
            throw new IllegalStateException("Bed is already occupied: " + request.bedCode());
        }

        bed.setStatus(BedStatus.OCCUPIED);
        bedRepository.save(bed);

        long count = admissionRepository.count();
        Admission admission = new Admission();
        admission.setCode("AD" + String.format("%03d", count + 1));
        admission.setPatientName(request.patientName());
        admission.setCheckInDate(request.checkInDate());
        admission.setCheckOutDate(request.checkOutDate());
        admission.setBed(bed);

        log.info("Created admission: {}", admission.getCode());
        return toResponse(admissionRepository.save(admission));
    }

    public AdmissionResponse update(String code, UpdateAdmissionRequest request) {
        Admission admission = admissionRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("Admission not found: " + code));
        admission.setCheckOutDate(request.checkOutDate());
        return toResponse(admissionRepository.save(admission));
    }

    public void discharge(String code) {
        Admission admission = admissionRepository.findByCode(code)
            .orElseThrow(() -> new IllegalArgumentException("Admission not found: " + code));

        Bed bed = admission.getBed();
        bed.setStatus(BedStatus.AVAILABLE);
        bedRepository.save(bed);

        admissionRepository.delete(admission);
        log.info("Discharged admission: {}", code);
    }

    @Scheduled(cron = "0 0 12 * * *")
    public void autoDischarge() {
        List<Admission> overdue = admissionRepository.findByCheckOutDateBefore(LocalDate.now());
        overdue.forEach(admission -> {
            admission.getBed().setStatus(BedStatus.AVAILABLE);
            bedRepository.save(admission.getBed());
            admissionRepository.delete(admission);
        });
        log.info("Auto-discharged {} admissions", overdue.size());
    }

    private AdmissionResponse toResponse(Admission a) {
        return new AdmissionResponse(
            a.getId(), a.getCode(),
            a.getPatientName(),
            a.getCheckInDate(), a.getCheckOutDate(),
            a.getBed().getId(), a.getBed().getCode(),
            a.getBed().getDepartment().getName()
        );
    }
}

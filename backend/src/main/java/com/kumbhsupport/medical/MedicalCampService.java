package com.kumbhsupport.medical;

import com.kumbhsupport.common.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class MedicalCampService {

    private final MedicalCampRepository repository;

    public MedicalCampService(MedicalCampRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<MedicalDtos.MedicalCampDto> listCamps(String city, String campType, Boolean openOnly) {
        return repository.findAllByOrderByCityAscNameEnAsc().stream()
                .filter(c -> isBlankOrAll(city) || c.getCity().equalsIgnoreCase(city.trim()))
                .filter(c -> isBlankOrAll(campType) || c.getCampType().equalsIgnoreCase(campType.trim()))
                .filter(c -> !Boolean.TRUE.equals(openOnly) || Boolean.TRUE.equals(c.getOpen()))
                .map(MedicalDtos.MedicalCampDto::fromEntity)
                .toList();
    }

    @Transactional
    public MedicalDtos.MedicalCampDto updateCampStatus(
            String code,
            MedicalDtos.UpdateMedicalCampStatusRequest req
    ) {
        MedicalCampEntity camp = repository.findByCodeIgnoreCase(code.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Medical camp not found: " + code));

        if (req.availableBeds() > camp.getTotalBeds()) {
            throw new IllegalArgumentException("Available beds cannot exceed total beds (" + camp.getTotalBeds() + ")");
        }

        camp.setAvailableBeds(req.availableBeds());
        camp.setAmbulancesAvailable(req.ambulancesAvailable());
        camp.setOpen(req.open());
        camp.setUpdatedAt(LocalDateTime.now());
        return MedicalDtos.MedicalCampDto.fromEntity(repository.save(camp));
    }

    private static boolean isBlankOrAll(String value) {
        return value == null || value.isBlank() || "ALL".equalsIgnoreCase(value.trim());
    }
}

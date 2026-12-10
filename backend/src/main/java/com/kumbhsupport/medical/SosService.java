package com.kumbhsupport.medical;

import com.kumbhsupport.auth.UserEntity;
import com.kumbhsupport.common.CodeGenerator;
import com.kumbhsupport.common.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SosService {

    private final SosRequestRepository repository;

    public SosService(SosRequestRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public MedicalDtos.SosDto submitSos(UserEntity currentUser, MedicalDtos.CreateSosRequest req) {
        String city = req.city().trim().toUpperCase();
        LocalDateTime now = LocalDateTime.now();

        SosRequestEntity entity = new SosRequestEntity();
        entity.setTicketCode(CodeGenerator.generateUnique("SOS27", city, repository::existsByTicketCodeIgnoreCase));
        entity.setUser(currentUser);
        entity.setReporterName(req.reporterName().trim());
        entity.setReporterPhone(req.reporterPhone().trim());
        entity.setCity(city);
        entity.setLocationDetails(req.locationDetails().trim());
        entity.setGhatCode(req.ghatCode() == null || req.ghatCode().isBlank() ? null : req.ghatCode().trim());
        entity.setEmergencyType(req.emergencyType().trim().toUpperCase());
        entity.setDescription(req.description().trim());
        entity.setStatus("OPEN");
        entity.setCreatedAt(now);
        entity.setUpdatedAt(now);

        return MedicalDtos.SosDto.fromEntity(repository.save(entity), false);
    }

    @Transactional(readOnly = true)
    public MedicalDtos.SosDto lookupPublicTicket(String ticketCode) {
        SosRequestEntity entity = repository.findByTicketCodeIgnoreCase(ticketCode.trim())
                .orElseThrow(() -> new ResourceNotFoundException("SOS ticket not found: " + ticketCode));
        return MedicalDtos.SosDto.fromEntity(entity, true);
    }

    @Transactional(readOnly = true)
    public List<MedicalDtos.SosDto> listMySos(Long userId) {
        return repository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(e -> MedicalDtos.SosDto.fromEntity(e, false))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<MedicalDtos.SosDto> listAllForStaff(String city, String status, String emergencyType) {
        return repository.findAllByOrderByCreatedAtDesc().stream()
                .filter(s -> isBlankOrAll(city) || s.getCity().equalsIgnoreCase(city.trim()))
                .filter(s -> isBlankOrAll(status) || s.getStatus().equalsIgnoreCase(status.trim()))
                .filter(s -> isBlankOrAll(emergencyType) || s.getEmergencyType().equalsIgnoreCase(emergencyType.trim()))
                .map(e -> MedicalDtos.SosDto.fromEntity(e, false))
                .toList();
    }

    @Transactional
    public MedicalDtos.SosDto updateStatus(String ticketCode, MedicalDtos.UpdateSosStatusRequest req) {
        SosRequestEntity entity = repository.findByTicketCodeIgnoreCase(ticketCode.trim())
                .orElseThrow(() -> new ResourceNotFoundException("SOS ticket not found: " + ticketCode));

        entity.setStatus(req.status().trim().toUpperCase());
        if (req.assignedUnit() != null) {
            entity.setAssignedUnit(req.assignedUnit().isBlank() ? null : req.assignedUnit().trim());
        }
        if (req.resolutionNotes() != null) {
            entity.setResolutionNotes(req.resolutionNotes().isBlank() ? null : req.resolutionNotes().trim());
        }
        entity.setUpdatedAt(LocalDateTime.now());
        return MedicalDtos.SosDto.fromEntity(repository.save(entity), false);
    }

    private static boolean isBlankOrAll(String value) {
        return value == null || value.isBlank() || "ALL".equalsIgnoreCase(value.trim());
    }
}

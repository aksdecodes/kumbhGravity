package com.kumbhsupport.medical;

import com.kumbhsupport.auth.UserEntity;
import com.kumbhsupport.common.CodeGenerator;
import com.kumbhsupport.common.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class LostFoundService {

    private final LostFoundRepository repository;

    public LostFoundService(LostFoundRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public MedicalDtos.LostFoundDto reportCase(UserEntity currentUser, MedicalDtos.CreateLostFoundRequest req) {
        String city = req.city().trim().toUpperCase();
        LocalDateTime now = LocalDateTime.now();

        LostFoundEntity entity = new LostFoundEntity();
        entity.setCaseCode(CodeGenerator.generateUnique("LF27", city, repository::existsByCaseCodeIgnoreCase));
        entity.setUser(currentUser);
        entity.setReportType(req.reportType().trim().toUpperCase());
        entity.setCity(city);
        entity.setLastSeenLocation(req.lastSeenLocation().trim());
        entity.setSubjectName(req.subjectName().trim());
        entity.setAge(req.age());
        entity.setGender(req.gender() == null || req.gender().isBlank() ? null : req.gender().trim().toUpperCase());
        entity.setDescription(req.description().trim());
        entity.setReporterName(req.reporterName().trim());
        entity.setReporterPhone(req.reporterPhone().trim());
        entity.setStatus("OPEN");
        entity.setCreatedAt(now);
        entity.setUpdatedAt(now);

        return MedicalDtos.LostFoundDto.fromEntity(repository.save(entity), false);
    }

    @Transactional(readOnly = true)
    public List<MedicalDtos.LostFoundDto> searchCases(
            String city,
            String reportType,
            String status,
            String query,
            boolean maskPhone
    ) {
        String q = (query == null || query.isBlank()) ? null : query.trim().toLowerCase();
        return repository.findAllByOrderByCreatedAtDesc().stream()
                .filter(c -> isBlankOrAll(city) || c.getCity().equalsIgnoreCase(city.trim()))
                .filter(c -> isBlankOrAll(reportType) || c.getReportType().equalsIgnoreCase(reportType.trim()))
                .filter(c -> isBlankOrAll(status) || c.getStatus().equalsIgnoreCase(status.trim()))
                .filter(c -> q == null
                        || c.getSubjectName().toLowerCase().contains(q)
                        || c.getDescription().toLowerCase().contains(q)
                        || c.getLastSeenLocation().toLowerCase().contains(q)
                        || c.getCaseCode().toLowerCase().contains(q))
                .map(e -> MedicalDtos.LostFoundDto.fromEntity(e, maskPhone))
                .toList();
    }

    @Transactional
    public MedicalDtos.LostFoundDto updateCaseStatus(
            String caseCode,
            MedicalDtos.UpdateLostFoundStatusRequest req
    ) {
        LostFoundEntity entity = repository.findByCaseCodeIgnoreCase(caseCode.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Lost & Found case not found: " + caseCode));

        entity.setStatus(req.status().trim().toUpperCase());
        if (req.staffNotes() != null) {
            entity.setStaffNotes(req.staffNotes().isBlank() ? null : req.staffNotes().trim());
        }
        entity.setUpdatedAt(LocalDateTime.now());
        return MedicalDtos.LostFoundDto.fromEntity(repository.save(entity), false);
    }

    private static boolean isBlankOrAll(String value) {
        return value == null || value.isBlank() || "ALL".equalsIgnoreCase(value.trim());
    }
}

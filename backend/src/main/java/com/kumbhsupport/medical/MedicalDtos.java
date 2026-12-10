package com.kumbhsupport.medical;

import com.kumbhsupport.common.CodeGenerator;
import com.kumbhsupport.common.LocalizedText;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public final class MedicalDtos {

    private MedicalDtos() {}

    public record MedicalCampDto(
            Long id,
            String code,
            String city,
            String zoneName,
            String campType,
            LocalizedText name,
            LocalizedText address,
            Integer totalBeds,
            Integer availableBeds,
            Integer ambulancesAvailable,
            boolean is24x7,
            boolean open,
            String contactPhone,
            BigDecimal latitude,
            BigDecimal longitude,
            LocalDateTime updatedAt
    ) {
        public static MedicalCampDto fromEntity(MedicalCampEntity e) {
            return new MedicalCampDto(
                    e.getId(),
                    e.getCode(),
                    e.getCity(),
                    e.getZoneName(),
                    e.getCampType(),
                    new LocalizedText(e.getNameEn(), e.getNameMr(), e.getNameHi()),
                    new LocalizedText(e.getAddressEn(), e.getAddressMr(), e.getAddressHi()),
                    e.getTotalBeds(),
                    e.getAvailableBeds(),
                    e.getAmbulancesAvailable(),
                    Boolean.TRUE.equals(e.getIs24x7()),
                    Boolean.TRUE.equals(e.getOpen()),
                    e.getContactPhone(),
                    e.getLatitude(),
                    e.getLongitude(),
                    e.getUpdatedAt()
            );
        }
    }

    public record UpdateMedicalCampStatusRequest(
            @NotNull @Min(0) Integer availableBeds,
            @NotNull @Min(0) Integer ambulancesAvailable,
            @NotNull Boolean open
    ) {}

    public record CreateSosRequest(
            @NotBlank @Size(min = 2, max = 150) String reporterName,
            @NotBlank @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone must be 10-15 digits")
            String reporterPhone,
            @NotBlank @Pattern(regexp = "NASHIK|TRIMBAKESHWAR", flags = Pattern.Flag.CASE_INSENSITIVE)
            String city,
            @NotBlank @Size(min = 3, max = 250) String locationDetails,
            @Size(max = 40) String ghatCode,
            @NotBlank @Pattern(regexp = "MEDICAL|CROWD_CRUSH|POLICE_HELP|MISSING_ELDERLY_CHILD|FIRE_SAFETY",
                    flags = Pattern.Flag.CASE_INSENSITIVE)
            String emergencyType,
            @NotBlank @Size(min = 5, max = 1000) String description
    ) {}

    public record UpdateSosStatusRequest(
            @NotBlank @Pattern(regexp = "OPEN|DISPATCHED|RESOLVED", flags = Pattern.Flag.CASE_INSENSITIVE)
            String status,
            @Size(max = 120) String assignedUnit,
            @Size(max = 500) String resolutionNotes
    ) {}

    public record SosDto(
            Long id,
            String ticketCode,
            String reporterName,
            String reporterPhone,
            String city,
            String locationDetails,
            String ghatCode,
            String emergencyType,
            String description,
            String status,
            String assignedUnit,
            String resolutionNotes,
            LocalDateTime createdAt,
            LocalDateTime updatedAt
    ) {
        public static SosDto fromEntity(SosRequestEntity e, boolean maskPhone) {
            return new SosDto(
                    e.getId(),
                    e.getTicketCode(),
                    e.getReporterName(),
                    maskPhone ? CodeGenerator.maskPhone(e.getReporterPhone()) : e.getReporterPhone(),
                    e.getCity(),
                    e.getLocationDetails(),
                    e.getGhatCode(),
                    e.getEmergencyType(),
                    e.getDescription(),
                    e.getStatus(),
                    e.getAssignedUnit(),
                    e.getResolutionNotes(),
                    e.getCreatedAt(),
                    e.getUpdatedAt()
            );
        }
    }

    public record CreateLostFoundRequest(
            @NotBlank @Pattern(regexp = "MISSING_PERSON|FOUND_PERSON|LOST_ITEM|FOUND_ITEM",
                    flags = Pattern.Flag.CASE_INSENSITIVE)
            String reportType,
            @NotBlank @Pattern(regexp = "NASHIK|TRIMBAKESHWAR", flags = Pattern.Flag.CASE_INSENSITIVE)
            String city,
            @NotBlank @Size(min = 3, max = 200) String lastSeenLocation,
            @NotBlank @Size(min = 2, max = 150) String subjectName,
            @Min(0) @Max(120) Integer age,
            @Pattern(regexp = "MALE|FEMALE|OTHER", flags = Pattern.Flag.CASE_INSENSITIVE)
            String gender,
            @NotBlank @Size(min = 5, max = 1000) String description,
            @NotBlank @Size(min = 2, max = 150) String reporterName,
            @NotBlank @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone must be 10-15 digits")
            String reporterPhone
    ) {}

    public record UpdateLostFoundStatusRequest(
            @NotBlank @Pattern(regexp = "OPEN|MATCHED|REUNITED|CLOSED", flags = Pattern.Flag.CASE_INSENSITIVE)
            String status,
            @Size(max = 500) String staffNotes
    ) {}

    public record LostFoundDto(
            Long id,
            String caseCode,
            String reportType,
            String city,
            String lastSeenLocation,
            String subjectName,
            Integer age,
            String gender,
            String description,
            String reporterName,
            String reporterPhone,
            String status,
            String staffNotes,
            LocalDateTime createdAt,
            LocalDateTime updatedAt
    ) {
        public static LostFoundDto fromEntity(LostFoundEntity e, boolean maskPhone) {
            return new LostFoundDto(
                    e.getId(),
                    e.getCaseCode(),
                    e.getReportType(),
                    e.getCity(),
                    e.getLastSeenLocation(),
                    e.getSubjectName(),
                    e.getAge(),
                    e.getGender(),
                    e.getDescription(),
                    e.getReporterName(),
                    maskPhone ? CodeGenerator.maskPhone(e.getReporterPhone()) : e.getReporterPhone(),
                    e.getStatus(),
                    e.getStaffNotes(),
                    e.getCreatedAt(),
                    e.getUpdatedAt()
            );
        }
    }
}

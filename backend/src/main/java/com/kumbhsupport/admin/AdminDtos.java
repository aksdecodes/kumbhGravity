package com.kumbhsupport.admin;

import com.kumbhsupport.advisory.AdvisoryDto;
import com.kumbhsupport.auth.Role;
import com.kumbhsupport.auth.UserEntity;
import jakarta.validation.constraints.*;

import java.time.LocalDateTime;
import java.util.List;

public final class AdminDtos {

    private AdminDtos() {}

    public record UpdateGhatStatusRequest(
            @NotBlank @Pattern(regexp = "LOW|MODERATE|HIGH|CRITICAL", flags = Pattern.Flag.CASE_INSENSITIVE)
            String crowdLevel,
            @NotNull Boolean open
    ) {}

    public record CreateAdvisoryRequest(
            @NotBlank @Pattern(regexp = "NASHIK|TRIMBAKESHWAR|ALL", flags = Pattern.Flag.CASE_INSENSITIVE)
            String city,
            @NotBlank @Pattern(regexp = "INFO|WARNING|URGENT", flags = Pattern.Flag.CASE_INSENSITIVE)
            String severity,
            @NotBlank @Size(min = 2, max = 40) String category,
            @NotBlank @Size(min = 3, max = 200) String titleEn,
            @Size(max = 200) String titleMr,
            @Size(max = 200) String titleHi,
            @NotBlank @Size(min = 5, max = 1000) String messageEn,
            @Size(max = 1000) String messageMr,
            @Size(max = 1000) String messageHi
    ) {}

    public record CreateStaffRequest(
            @NotBlank @Size(min = 2, max = 150) String fullName,
            @NotBlank @Pattern(regexp = "^[0-9]{10,15}$", message = "Mobile number must be 10-15 digits")
            String mobileNumber,
            @NotBlank @Email String email,
            @NotBlank @Size(min = 6, max = 100) String password,
            @NotNull Role role,
            @NotBlank @Pattern(regexp = "NASHIK|TRIMBAKESHWAR|ALL", flags = Pattern.Flag.CASE_INSENSITIVE)
            String cityAssigned
    ) {}

    public record UpdateUserActiveRequest(@NotNull Boolean active) {}

    public record AdminUserDto(
            Long id,
            String fullName,
            String email,
            String mobileNumber,
            Role role,
            String cityAssigned,
            boolean active,
            LocalDateTime createdAt
    ) {
        public static AdminUserDto fromEntity(UserEntity u) {
            return new AdminUserDto(
                    u.getId(),
                    u.getFullName(),
                    u.getEmail(),
                    u.getMobileNumber(),
                    u.getRole(),
                    u.getCityAssigned(),
                    Boolean.TRUE.equals(u.getActive()),
                    u.getCreatedAt()
            );
        }
    }

    public record AuditLogDto(
            Long id,
            String actorName,
            String actorRole,
            String actionType,
            String targetRef,
            String details,
            LocalDateTime createdAt
    ) {
        public static AuditLogDto fromEntity(AuditLogEntity e) {
            return new AuditLogDto(
                    e.getId(),
                    e.getActorName(),
                    e.getActorRole(),
                    e.getActionType(),
                    e.getTargetRef(),
                    e.getDetails(),
                    e.getCreatedAt()
            );
        }
    }

    public record CommandSummaryDto(
            long totalGhats,
            long openGhats,
            long highCrowdGhats,
            long activeAdvisories,
            long totalPasses,
            long verifiedPasses,
            long openSos,
            long dispatchedSos,
            long openLostFound,
            long totalMedicalBeds,
            long availableMedicalBeds,
            long availableAmbulances,
            long availableParkingSlots,
            long availableStaySpots,
            List<AuditLogDto> recentAuditLogs,
            List<AdvisoryDto> recentAdvisories
    ) {}
}

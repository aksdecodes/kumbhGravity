package com.kumbhsupport.pilgrim;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public final class PassDtos {

    private PassDtos() {}

    public record MemberRequest(
            @NotBlank @Size(min = 2, max = 150) String fullName,
            @NotNull @Min(0) @Max(120) Integer age,
            @NotBlank @Pattern(regexp = "MALE|FEMALE|OTHER", flags = Pattern.Flag.CASE_INSENSITIVE,
                    message = "Gender must be MALE, FEMALE, or OTHER")
            String gender,
            @Size(max = 10) String idProofLast4
    ) {}

    public record CreatePassRequest(
            @NotBlank @Pattern(regexp = "NASHIK|TRIMBAKESHWAR|BOTH", flags = Pattern.Flag.CASE_INSENSITIVE,
                    message = "Target city must be NASHIK, TRIMBAKESHWAR, or BOTH")
            String targetCity,
            @NotNull LocalDate visitDate,
            @Size(max = 40) String preferredGhatCode,
            @Pattern(regexp = "TRAIN|BUS|PRIVATE_VEHICLE|WALKING", flags = Pattern.Flag.CASE_INSENSITIVE,
                    message = "Arrival mode must be TRAIN, BUS, PRIVATE_VEHICLE, or WALKING")
            String arrivalMode,
            @Size(max = 30) String vehicleNumber,
            @NotBlank @Size(min = 2, max = 120) String emergencyContactName,
            @NotBlank @Pattern(regexp = "^[0-9]{10,15}$", message = "Emergency phone must be 10-15 digits")
            String emergencyContactPhone,
            @NotEmpty @Size(max = 50) List<@Valid MemberRequest> members
    ) {}

    public record MemberDto(
            Long id,
            String fullName,
            Integer age,
            String gender,
            String idProofLast4
    ) {
        public static MemberDto fromEntity(PassMemberEntity m) {
            return new MemberDto(m.getId(), m.getFullName(), m.getAge(), m.getGender(), m.getIdProofLast4());
        }
    }

    public record PilgrimPassDto(
            Long id,
            String passCode,
            String leadName,
            String leadMobile,
            String targetCity,
            LocalDate visitDate,
            String preferredGhatCode,
            String arrivalMode,
            String vehicleNumber,
            String emergencyContactName,
            String emergencyContactPhone,
            Integer groupSize,
            String status,
            LocalDateTime createdAt,
            List<MemberDto> members
    ) {
        public static PilgrimPassDto fromEntity(PilgrimPassEntity p) {
            return new PilgrimPassDto(
                    p.getId(),
                    p.getPassCode(),
                    p.getUser().getFullName(),
                    p.getUser().getMobileNumber(),
                    p.getTargetCity(),
                    p.getVisitDate(),
                    p.getPreferredGhatCode(),
                    p.getArrivalMode(),
                    p.getVehicleNumber(),
                    p.getEmergencyContactName(),
                    p.getEmergencyContactPhone(),
                    p.getGroupSize(),
                    p.getStatus(),
                    p.getCreatedAt(),
                    p.getMembers().stream().map(MemberDto::fromEntity).toList()
            );
        }
    }
}

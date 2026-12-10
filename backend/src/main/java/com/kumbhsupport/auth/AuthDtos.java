package com.kumbhsupport.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public final class AuthDtos {

    private AuthDtos() {}

    public record RegisterRequest(
            @NotBlank @Size(min = 2, max = 150) String fullName,
            @NotBlank @Pattern(regexp = "^[0-9]{10,15}$", message = "Mobile number must be 10-15 digits")
            String mobileNumber,
            @Email(message = "Invalid email format") String email,
            @NotBlank @Size(min = 6, max = 100) String password
    ) {}

    public record LoginRequest(
            @NotBlank String identifier,
            @NotBlank String password
    ) {}

    public record UserProfileDto(
            Long id,
            String fullName,
            String email,
            String mobileNumber,
            Role role,
            String cityAssigned
    ) {
        public static UserProfileDto fromEntity(UserEntity u) {
            return new UserProfileDto(
                    u.getId(),
                    u.getFullName(),
                    u.getEmail(),
                    u.getMobileNumber(),
                    u.getRole(),
                    u.getCityAssigned()
            );
        }
    }

    public record AuthResponse(
            String token,
            UserProfileDto user
    ) {}
}

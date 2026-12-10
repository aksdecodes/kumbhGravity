package com.kumbhsupport.auth;

import com.kumbhsupport.common.ConflictException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthDtos.AuthResponse register(AuthDtos.RegisterRequest request) {
        String mobile = request.mobileNumber().trim();
        String email = (request.email() == null || request.email().isBlank()) ? null : request.email().trim().toLowerCase();

        if (userRepository.existsByMobileNumber(mobile)) {
            throw new ConflictException("Mobile number is already registered");
        }
        if (email != null && userRepository.existsByEmailIgnoreCase(email)) {
            throw new ConflictException("Email is already registered");
        }

        UserEntity user = new UserEntity();
        user.setFullName(request.fullName().trim());
        user.setMobileNumber(mobile);
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(Role.PILGRIM);
        user.setCityAssigned("ALL");
        user.setActive(true);
        user.setCreatedAt(LocalDateTime.now());

        UserEntity saved = userRepository.save(user);
        String token = jwtService.generateToken(saved);
        return new AuthDtos.AuthResponse(token, AuthDtos.UserProfileDto.fromEntity(saved));
    }

    @Transactional(readOnly = true)
    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        String identifier = request.identifier().trim();
        UserEntity user = userRepository.findByEmailIgnoreCaseOrMobileNumber(identifier, identifier)
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials"));

        if (!Boolean.TRUE.equals(user.getActive())
                || !passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new BadCredentialsException("Invalid credentials");
        }

        String token = jwtService.generateToken(user);
        return new AuthDtos.AuthResponse(token, AuthDtos.UserProfileDto.fromEntity(user));
    }
}

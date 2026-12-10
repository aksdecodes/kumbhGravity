package com.kumbhsupport.auth;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

/**
 * Seeds sample Admin, Department Staff, and Pilgrim test accounts in dev/test profiles.
 */
@Component
@Profile({"dev", "test"})
public class StaffSeedRunner implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public StaffSeedRunner(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedIfAbsent("Mela Command Admin", "admin@kumbhsupport.in", "9000000001", "KumbhAdmin@2027", Role.ADMIN, "ALL");
        seedIfAbsent("Inspector Deshmukh (Police)", "police.nsk@kumbhsupport.in", "9000000002", "KumbhStaff@2027", Role.STAFF_POLICE, "NASHIK");
        seedIfAbsent("Dr. Kulkarni (Medical)", "medical.trm@kumbhsupport.in", "9000000003", "KumbhStaff@2027", Role.STAFF_MEDICAL, "TRIMBAKESHWAR");
        seedIfAbsent("Transport Officer Patil", "transport@kumbhsupport.in", "9000000004", "KumbhStaff@2027", Role.STAFF_TRANSPORT, "ALL");
        seedIfAbsent("Demo Pilgrim", "pilgrim@kumbhsupport.in", "9876543210", "Pilgrim@2027", Role.PILGRIM, "ALL");
    }

    private void seedIfAbsent(
            String name,
            String email,
            String mobile,
            String rawPassword,
            Role role,
            String cityAssigned
    ) {
        if (userRepository.existsByMobileNumber(mobile) || userRepository.existsByEmailIgnoreCase(email)) {
            return;
        }
        UserEntity user = new UserEntity();
        user.setFullName(name);
        user.setEmail(email);
        user.setMobileNumber(mobile);
        user.setPasswordHash(passwordEncoder.encode(rawPassword));
        user.setRole(role);
        user.setCityAssigned(cityAssigned);
        user.setActive(true);
        user.setCreatedAt(LocalDateTime.now());
        userRepository.save(user);
    }
}

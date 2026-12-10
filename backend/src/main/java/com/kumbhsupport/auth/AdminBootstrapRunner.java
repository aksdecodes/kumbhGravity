package com.kumbhsupport.auth;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

/**
 * Bootstraps a single production Admin account strictly from environment variables
 * when no ADMIN user exists yet. Never uses hardcoded default credentials.
 */
@Component
@Profile("prod")
public class AdminBootstrapRunner implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminBootstrapRunner.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin-bootstrap.full-name:Mela Command Admin}")
    private String fullName;

    @Value("${app.admin-bootstrap.email:}")
    private String email;

    @Value("${app.admin-bootstrap.mobile:}")
    private String mobile;

    @Value("${app.admin-bootstrap.password:}")
    private String password;

    public AdminBootstrapRunner(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.countByRole(Role.ADMIN) > 0) {
            return;
        }
        if (mobile == null || mobile.isBlank() || password == null || password.length() < 8) {
            log.warn("No ADMIN account exists and KUMBH_ADMIN_MOBILE / KUMBH_ADMIN_PASSWORD (min 8 chars) are not set. Skipping admin bootstrap.");
            return;
        }

        UserEntity admin = new UserEntity();
        admin.setFullName(fullName.trim());
        admin.setEmail(email == null || email.isBlank() ? null : email.trim().toLowerCase());
        admin.setMobileNumber(mobile.trim());
        admin.setPasswordHash(passwordEncoder.encode(password));
        admin.setRole(Role.ADMIN);
        admin.setCityAssigned("ALL");
        admin.setActive(true);
        admin.setCreatedAt(LocalDateTime.now());
        userRepository.save(admin);
        log.info("Bootstrapped initial production ADMIN account for mobile {}", admin.getMobileNumber());
    }
}

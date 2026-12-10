package com.kumbhsupport.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.kumbhsupport.auth.JwtAuthenticationFilter;
import com.kumbhsupport.common.ApiResponse;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.MediaType;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final ObjectMapper objectMapper;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter, ObjectMapper objectMapper) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
        this.objectMapper = objectMapper;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(Customizer.withDefaults())
                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .exceptionHandling(eh -> eh
                        .authenticationEntryPoint((req, res, ex) -> {
                            res.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                            res.setContentType(MediaType.APPLICATION_JSON_VALUE);
                            objectMapper.writeValue(res.getOutputStream(),
                                    ApiResponse.error("Authentication required"));
                        })
                        .accessDeniedHandler((req, res, ex) -> {
                            res.setStatus(HttpServletResponse.SC_FORBIDDEN);
                            res.setContentType(MediaType.APPLICATION_JSON_VALUE);
                            objectMapper.writeValue(res.getOutputStream(),
                                    ApiResponse.error("You do not have permission to perform this action"));
                        })
                )
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(
                                "/api/v1/public/**",
                                "/api/v1/auth/register",
                                "/api/v1/auth/login",
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**",
                                "/actuator/health"
                        ).permitAll()
                        .requestMatchers("/api/v1/passes/verify/**")
                        .hasAnyRole("ADMIN", "STAFF_POLICE", "STAFF_MEDICAL", "STAFF_TRANSPORT")
                        .requestMatchers("/api/v1/medical-camps/**")
                        .hasAnyRole("ADMIN", "STAFF_MEDICAL")
                        .requestMatchers("/api/v1/sos/my").authenticated()
                        .requestMatchers("/api/v1/sos/**")
                        .hasAnyRole("ADMIN", "STAFF_MEDICAL", "STAFF_POLICE")
                        .requestMatchers("/api/v1/lost-found/**")
                        .hasAnyRole("ADMIN", "STAFF_POLICE", "STAFF_MEDICAL")
                        .requestMatchers("/api/v1/transport/**", "/api/v1/accommodations/**")
                        .hasAnyRole("ADMIN", "STAFF_TRANSPORT", "STAFF_POLICE")
                        .requestMatchers("/api/v1/ops/ghats/**")
                        .hasAnyRole("ADMIN", "STAFF_POLICE", "STAFF_TRANSPORT")
                        .requestMatchers("/api/v1/ops/**")
                        .hasAnyRole("ADMIN", "STAFF_POLICE", "STAFF_MEDICAL", "STAFF_TRANSPORT")
                        .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}

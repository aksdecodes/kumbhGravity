package com.kumbhsupport.medical;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SosRequestRepository extends JpaRepository<SosRequestEntity, Long> {

    List<SosRequestEntity> findAllByOrderByCreatedAtDesc();

    List<SosRequestEntity> findByUserIdOrderByCreatedAtDesc(Long userId);

    Optional<SosRequestEntity> findByTicketCodeIgnoreCase(String ticketCode);

    boolean existsByTicketCodeIgnoreCase(String ticketCode);
}

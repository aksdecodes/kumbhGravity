package com.kumbhsupport.pilgrim;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PilgrimPassRepository extends JpaRepository<PilgrimPassEntity, Long> {

    List<PilgrimPassEntity> findByUserIdOrderByCreatedAtDesc(Long userId);

    Optional<PilgrimPassEntity> findByPassCodeIgnoreCase(String passCode);

    boolean existsByPassCodeIgnoreCase(String passCode);
}

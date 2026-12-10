package com.kumbhsupport.medical;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface LostFoundRepository extends JpaRepository<LostFoundEntity, Long> {

    List<LostFoundEntity> findAllByOrderByCreatedAtDesc();

    Optional<LostFoundEntity> findByCaseCodeIgnoreCase(String caseCode);

    boolean existsByCaseCodeIgnoreCase(String caseCode);
}

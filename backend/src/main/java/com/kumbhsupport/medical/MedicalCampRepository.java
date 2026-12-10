package com.kumbhsupport.medical;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MedicalCampRepository extends JpaRepository<MedicalCampEntity, Long> {

    List<MedicalCampEntity> findAllByOrderByCityAscNameEnAsc();

    Optional<MedicalCampEntity> findByCodeIgnoreCase(String code);
}

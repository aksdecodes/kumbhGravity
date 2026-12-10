package com.kumbhsupport.accommodation;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AccommodationRepository extends JpaRepository<AccommodationEntity, Long> {

    List<AccommodationEntity> findAllByOrderByCityAscNameEnAsc();

    Optional<AccommodationEntity> findByCodeIgnoreCase(String code);
}

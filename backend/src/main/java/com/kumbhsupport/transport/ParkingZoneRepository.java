package com.kumbhsupport.transport;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ParkingZoneRepository extends JpaRepository<ParkingZoneEntity, Long> {

    List<ParkingZoneEntity> findAllByOrderByCityAscNameEnAsc();

    Optional<ParkingZoneEntity> findByCodeIgnoreCase(String code);
}

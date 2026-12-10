package com.kumbhsupport.transport;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ShuttleRouteRepository extends JpaRepository<ShuttleRouteEntity, Long> {

    List<ShuttleRouteEntity> findAllByOrderByCityAscCodeAsc();

    Optional<ShuttleRouteEntity> findByCodeIgnoreCase(String code);
}

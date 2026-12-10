package com.kumbhsupport.ghat;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface GhatRepository extends JpaRepository<GhatEntity, Long> {

    List<GhatEntity> findAllByOrderByCityAscNameEnAsc();

    List<GhatEntity> findByCityIgnoreCaseOrderByNameEnAsc(String city);

    Optional<GhatEntity> findByCodeIgnoreCase(String code);
}

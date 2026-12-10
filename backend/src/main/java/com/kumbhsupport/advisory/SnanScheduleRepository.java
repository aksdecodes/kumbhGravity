package com.kumbhsupport.advisory;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SnanScheduleRepository extends JpaRepository<SnanScheduleEntity, Long> {

    List<SnanScheduleEntity> findAllByOrderBySnanDateAscStartTimeAsc();
}

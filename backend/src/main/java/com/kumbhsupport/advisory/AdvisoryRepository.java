package com.kumbhsupport.advisory;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AdvisoryRepository extends JpaRepository<AdvisoryEntity, Long> {

    List<AdvisoryEntity> findByActiveTrueOrderByPublishedAtDesc();

    List<AdvisoryEntity> findAllByOrderByPublishedAtDesc();
}

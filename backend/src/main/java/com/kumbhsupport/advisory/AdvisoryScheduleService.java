package com.kumbhsupport.advisory;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class AdvisoryScheduleService {

    private final SnanScheduleRepository snanScheduleRepository;
    private final AdvisoryRepository advisoryRepository;

    public AdvisoryScheduleService(
            SnanScheduleRepository snanScheduleRepository,
            AdvisoryRepository advisoryRepository
    ) {
        this.snanScheduleRepository = snanScheduleRepository;
        this.advisoryRepository = advisoryRepository;
    }

    public List<SnanScheduleDto> listSchedules(String city, Boolean shahiOnly) {
        return snanScheduleRepository.findAllByOrderBySnanDateAscStartTimeAsc().stream()
                .filter(s -> city == null || city.isBlank() || "ALL".equalsIgnoreCase(city)
                        || "BOTH".equalsIgnoreCase(s.getCity())
                        || s.getCity().equalsIgnoreCase(city.trim()))
                .filter(s -> !Boolean.TRUE.equals(shahiOnly) || Boolean.TRUE.equals(s.getShahiSnan()))
                .map(SnanScheduleDto::fromEntity)
                .toList();
    }

    public List<AdvisoryDto> listActiveAdvisories(String city) {
        return advisoryRepository.findByActiveTrueOrderByPublishedAtDesc().stream()
                .filter(a -> city == null || city.isBlank() || "ALL".equalsIgnoreCase(city)
                        || "ALL".equalsIgnoreCase(a.getCity())
                        || a.getCity().equalsIgnoreCase(city.trim()))
                .map(AdvisoryDto::fromEntity)
                .toList();
    }
}

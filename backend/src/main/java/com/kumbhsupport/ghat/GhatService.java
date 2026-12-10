package com.kumbhsupport.ghat;

import com.kumbhsupport.common.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

@Service
@Transactional(readOnly = true)
public class GhatService {

    private static final Set<String> VALID_CROWD_LEVELS = Set.of("LOW", "MODERATE", "HIGH", "CRITICAL");
    private final GhatRepository ghatRepository;

    public GhatService(GhatRepository ghatRepository) {
        this.ghatRepository = ghatRepository;
    }

    public List<GhatDto> listGhats(String city, String crowdLevel, Boolean openOnly) {
        List<GhatEntity> entities = (city != null && !city.isBlank() && !"ALL".equalsIgnoreCase(city))
                ? ghatRepository.findByCityIgnoreCaseOrderByNameEnAsc(city.trim())
                : ghatRepository.findAllByOrderByCityAscNameEnAsc();

        return entities.stream()
                .filter(g -> crowdLevel == null || crowdLevel.isBlank() || "ALL".equalsIgnoreCase(crowdLevel)
                        || g.getCrowdLevel().equalsIgnoreCase(crowdLevel.trim()))
                .filter(g -> !Boolean.TRUE.equals(openOnly) || Boolean.TRUE.equals(g.getOpen()))
                .map(GhatDto::fromEntity)
                .toList();
    }

    public GhatDto getByCode(String code) {
        GhatEntity entity = ghatRepository.findByCodeIgnoreCase(code)
                .orElseThrow(() -> new ResourceNotFoundException("Ghat not found for code: " + code));
        return GhatDto.fromEntity(entity);
    }

    @Transactional
    public GhatDto updateCrowdAndOpenStatus(String code, String crowdLevel, Boolean open) {
        String normalizedCrowd = crowdLevel.trim().toUpperCase();
        if (!VALID_CROWD_LEVELS.contains(normalizedCrowd)) {
            throw new IllegalArgumentException("Invalid crowd level: " + crowdLevel);
        }
        GhatEntity entity = ghatRepository.findByCodeIgnoreCase(code.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Ghat not found for code: " + code));
        entity.setCrowdLevel(normalizedCrowd);
        entity.setOpen(open);
        entity.setUpdatedAt(LocalDateTime.now());
        return GhatDto.fromEntity(ghatRepository.save(entity));
    }

    public GhatSummaryDto getSummary() {
        List<GhatEntity> all = ghatRepository.findAll();
        long total = all.size();
        long openCount = all.stream().filter(g -> Boolean.TRUE.equals(g.getOpen())).count();
        long nashikCount = all.stream().filter(g -> "NASHIK".equalsIgnoreCase(g.getCity())).count();
        long trimbakCount = all.stream().filter(g -> "TRIMBAKESHWAR".equalsIgnoreCase(g.getCity())).count();
        long highOrCritical = all.stream()
                .filter(g -> "HIGH".equalsIgnoreCase(g.getCrowdLevel()) || "CRITICAL".equalsIgnoreCase(g.getCrowdLevel()))
                .count();
        return new GhatSummaryDto(total, openCount, nashikCount, trimbakCount, highOrCritical);
    }

    public record GhatSummaryDto(
            long totalGhats,
            long openGhats,
            long nashikGhats,
            long trimbakeshwarGhats,
            long highCrowdGhats
    ) {}
}

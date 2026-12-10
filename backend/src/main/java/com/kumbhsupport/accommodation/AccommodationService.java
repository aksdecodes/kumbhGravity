package com.kumbhsupport.accommodation;

import com.kumbhsupport.common.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AccommodationService {

    private final AccommodationRepository repository;

    public AccommodationService(AccommodationRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<AccommodationDtos.AccommodationDto> listAccommodations(
            String city,
            String stayType,
            Boolean openOnly,
            String query
    ) {
        String q = (query == null || query.isBlank()) ? null : query.trim().toLowerCase();
        return repository.findAllByOrderByCityAscNameEnAsc().stream()
                .filter(a -> isBlankOrAll(city) || a.getCity().equalsIgnoreCase(city.trim()))
                .filter(a -> isBlankOrAll(stayType) || a.getStayType().equalsIgnoreCase(stayType.trim()))
                .filter(a -> !Boolean.TRUE.equals(openOnly) || Boolean.TRUE.equals(a.getOpen()))
                .filter(a -> q == null
                        || a.getNameEn().toLowerCase().contains(q)
                        || a.getAddressEn().toLowerCase().contains(q)
                        || a.getCode().toLowerCase().contains(q))
                .map(AccommodationDtos.AccommodationDto::fromEntity)
                .toList();
    }

    @Transactional
    public AccommodationDtos.AccommodationDto updateStatus(
            String code,
            AccommodationDtos.UpdateAccommodationStatusRequest req
    ) {
        AccommodationEntity entity = repository.findByCodeIgnoreCase(code.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Accommodation not found: " + code));
        if (req.availableSpots() > entity.getTotalCapacity()) {
            throw new IllegalArgumentException(
                    "Available spots cannot exceed total capacity (" + entity.getTotalCapacity() + ")");
        }
        entity.setAvailableSpots(req.availableSpots());
        entity.setOpen(req.open());
        entity.setUpdatedAt(LocalDateTime.now());
        return AccommodationDtos.AccommodationDto.fromEntity(repository.save(entity));
    }

    private static boolean isBlankOrAll(String value) {
        return value == null || value.isBlank() || "ALL".equalsIgnoreCase(value.trim());
    }
}

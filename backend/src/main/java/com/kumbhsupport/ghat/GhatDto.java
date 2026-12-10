package com.kumbhsupport.ghat;

import com.kumbhsupport.common.LocalizedText;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record GhatDto(
        Long id,
        String code,
        String city,
        String zoneName,
        LocalizedText name,
        LocalizedText description,
        Integer capacity,
        String crowdLevel,
        boolean open,
        Amenities amenities,
        BigDecimal latitude,
        BigDecimal longitude,
        LocalDateTime updatedAt
) {
    public record Amenities(
            boolean changingRooms,
            boolean drinkingWater,
            boolean medicalPost
    ) {}

    public static GhatDto fromEntity(GhatEntity e) {
        return new GhatDto(
                e.getId(),
                e.getCode(),
                e.getCity(),
                e.getZoneName(),
                new LocalizedText(e.getNameEn(), e.getNameMr(), e.getNameHi()),
                new LocalizedText(e.getDescriptionEn(), e.getDescriptionMr(), e.getDescriptionHi()),
                e.getCapacity(),
                e.getCrowdLevel(),
                Boolean.TRUE.equals(e.getOpen()),
                new Amenities(
                        Boolean.TRUE.equals(e.getHasChangingRooms()),
                        Boolean.TRUE.equals(e.getHasDrinkingWater()),
                        Boolean.TRUE.equals(e.getHasMedicalPost())
                ),
                e.getLatitude(),
                e.getLongitude(),
                e.getUpdatedAt()
        );
    }
}

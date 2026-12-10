package com.kumbhsupport.accommodation;

import com.kumbhsupport.common.LocalizedText;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public final class AccommodationDtos {

    private AccommodationDtos() {}

    public record AccommodationDto(
            Long id,
            String code,
            String city,
            String stayType,
            LocalizedText name,
            LocalizedText address,
            Integer totalCapacity,
            Integer availableSpots,
            Integer pricePerNightInr,
            boolean verified,
            boolean open,
            String contactPhone,
            boolean hasLockers,
            boolean hasMeals,
            LocalDateTime updatedAt
    ) {
        public static AccommodationDto fromEntity(AccommodationEntity e) {
            return new AccommodationDto(
                    e.getId(),
                    e.getCode(),
                    e.getCity(),
                    e.getStayType(),
                    new LocalizedText(e.getNameEn(), e.getNameMr(), e.getNameHi()),
                    new LocalizedText(e.getAddressEn(), e.getAddressMr(), e.getAddressHi()),
                    e.getTotalCapacity(),
                    e.getAvailableSpots(),
                    e.getPricePerNightInr(),
                    Boolean.TRUE.equals(e.getVerified()),
                    Boolean.TRUE.equals(e.getOpen()),
                    e.getContactPhone(),
                    Boolean.TRUE.equals(e.getHasLockers()),
                    Boolean.TRUE.equals(e.getHasMeals()),
                    e.getUpdatedAt()
            );
        }
    }

    public record UpdateAccommodationStatusRequest(
            @NotNull @Min(0) Integer availableSpots,
            @NotNull Boolean open
    ) {}
}

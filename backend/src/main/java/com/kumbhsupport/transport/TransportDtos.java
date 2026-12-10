package com.kumbhsupport.transport;

import com.kumbhsupport.common.LocalizedText;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public final class TransportDtos {

    private TransportDtos() {}

    public record ParkingZoneDto(
            Long id,
            String code,
            String city,
            String sectorName,
            String vehicleType,
            LocalizedText name,
            String approachHighway,
            Integer totalSlots,
            Integer availableSlots,
            boolean shuttleAvailable,
            boolean open,
            LocalDateTime updatedAt
    ) {
        public static ParkingZoneDto fromEntity(ParkingZoneEntity e) {
            return new ParkingZoneDto(
                    e.getId(),
                    e.getCode(),
                    e.getCity(),
                    e.getSectorName(),
                    e.getVehicleType(),
                    new LocalizedText(e.getNameEn(), e.getNameMr(), e.getNameHi()),
                    e.getApproachHighway(),
                    e.getTotalSlots(),
                    e.getAvailableSlots(),
                    Boolean.TRUE.equals(e.getShuttleAvailable()),
                    Boolean.TRUE.equals(e.getOpen()),
                    e.getUpdatedAt()
            );
        }
    }

    public record ShuttleRouteDto(
            Long id,
            String code,
            String city,
            LocalizedText routeName,
            String originHub,
            String destinationGhat,
            Integer frequencyMins,
            String operatingHours,
            boolean free,
            Integer fareInr,
            boolean active
    ) {
        public static ShuttleRouteDto fromEntity(ShuttleRouteEntity e) {
            return new ShuttleRouteDto(
                    e.getId(),
                    e.getCode(),
                    e.getCity(),
                    new LocalizedText(e.getRouteNameEn(), e.getRouteNameMr(), e.getRouteNameHi()),
                    e.getOriginHub(),
                    e.getDestinationGhat(),
                    e.getFrequencyMins(),
                    e.getOperatingHours(),
                    Boolean.TRUE.equals(e.getFree()),
                    e.getFareInr(),
                    Boolean.TRUE.equals(e.getActive())
            );
        }
    }

    public record UpdateParkingStatusRequest(
            @NotNull @Min(0) Integer availableSlots,
            @NotNull Boolean open
    ) {}

    public record UpdateShuttleStatusRequest(
            @NotNull @Min(1) Integer frequencyMins,
            @NotNull Boolean active
    ) {}
}

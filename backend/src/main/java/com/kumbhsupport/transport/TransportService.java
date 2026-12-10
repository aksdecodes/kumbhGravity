package com.kumbhsupport.transport;

import com.kumbhsupport.common.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransportService {

    private final ParkingZoneRepository parkingRepository;
    private final ShuttleRouteRepository shuttleRepository;

    public TransportService(ParkingZoneRepository parkingRepository, ShuttleRouteRepository shuttleRepository) {
        this.parkingRepository = parkingRepository;
        this.shuttleRepository = shuttleRepository;
    }

    @Transactional(readOnly = true)
    public List<TransportDtos.ParkingZoneDto> listParking(String city, String vehicleType, Boolean openOnly) {
        return parkingRepository.findAllByOrderByCityAscNameEnAsc().stream()
                .filter(p -> isBlankOrAll(city) || p.getCity().equalsIgnoreCase(city.trim()))
                .filter(p -> isBlankOrAll(vehicleType) || p.getVehicleType().equalsIgnoreCase(vehicleType.trim()))
                .filter(p -> !Boolean.TRUE.equals(openOnly) || Boolean.TRUE.equals(p.getOpen()))
                .map(TransportDtos.ParkingZoneDto::fromEntity)
                .toList();
    }

    @Transactional
    public TransportDtos.ParkingZoneDto updateParkingStatus(
            String code,
            TransportDtos.UpdateParkingStatusRequest req
    ) {
        ParkingZoneEntity zone = parkingRepository.findByCodeIgnoreCase(code.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Parking zone not found: " + code));
        if (req.availableSlots() > zone.getTotalSlots()) {
            throw new IllegalArgumentException("Available slots cannot exceed total slots (" + zone.getTotalSlots() + ")");
        }
        zone.setAvailableSlots(req.availableSlots());
        zone.setOpen(req.open());
        zone.setUpdatedAt(LocalDateTime.now());
        return TransportDtos.ParkingZoneDto.fromEntity(parkingRepository.save(zone));
    }

    @Transactional(readOnly = true)
    public List<TransportDtos.ShuttleRouteDto> listShuttles(String city, Boolean activeOnly) {
        return shuttleRepository.findAllByOrderByCityAscCodeAsc().stream()
                .filter(s -> isBlankOrAll(city) || s.getCity().equalsIgnoreCase(city.trim()))
                .filter(s -> !Boolean.TRUE.equals(activeOnly) || Boolean.TRUE.equals(s.getActive()))
                .map(TransportDtos.ShuttleRouteDto::fromEntity)
                .toList();
    }

    @Transactional
    public TransportDtos.ShuttleRouteDto updateShuttleStatus(
            String code,
            TransportDtos.UpdateShuttleStatusRequest req
    ) {
        ShuttleRouteEntity route = shuttleRepository.findByCodeIgnoreCase(code.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Shuttle route not found: " + code));
        route.setFrequencyMins(req.frequencyMins());
        route.setActive(req.active());
        return TransportDtos.ShuttleRouteDto.fromEntity(shuttleRepository.save(route));
    }

    private static boolean isBlankOrAll(String value) {
        return value == null || value.isBlank() || "ALL".equalsIgnoreCase(value.trim());
    }
}

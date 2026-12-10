package com.kumbhsupport.transport;

import com.kumbhsupport.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Transport & Parking", description = "Outer parking availability and pilgrim shuttle corridors")
public class TransportController {

    private final TransportService service;

    public TransportController(TransportService service) {
        this.service = service;
    }

    @GetMapping("/api/v1/public/parking")
    @Operation(summary = "List outer parking zones across Nashik & Trimbakeshwar")
    public ApiResponse<List<TransportDtos.ParkingZoneDto>> listParking(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String vehicleType,
            @RequestParam(required = false) Boolean openOnly
    ) {
        return ApiResponse.ok(service.listParking(city, vehicleType, openOnly));
    }

    @PatchMapping("/api/v1/transport/parking/{code}/status")
    @Operation(summary = "Transport/Police Staff or Admin updates parking slot availability")
    public ApiResponse<TransportDtos.ParkingZoneDto> updateParking(
            @PathVariable String code,
            @Valid @RequestBody TransportDtos.UpdateParkingStatusRequest request
    ) {
        return ApiResponse.ok("Parking status updated", service.updateParkingStatus(code, request));
    }

    @GetMapping("/api/v1/public/shuttles")
    @Operation(summary = "List Kumbh shuttle routes and frequencies")
    public ApiResponse<List<TransportDtos.ShuttleRouteDto>> listShuttles(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) Boolean activeOnly
    ) {
        return ApiResponse.ok(service.listShuttles(city, activeOnly));
    }

    @PatchMapping("/api/v1/transport/shuttles/{code}/status")
    @Operation(summary = "Transport/Police Staff or Admin updates shuttle frequency and active status")
    public ApiResponse<TransportDtos.ShuttleRouteDto> updateShuttle(
            @PathVariable String code,
            @Valid @RequestBody TransportDtos.UpdateShuttleStatusRequest request
    ) {
        return ApiResponse.ok("Shuttle route updated", service.updateShuttleStatus(code, request));
    }
}

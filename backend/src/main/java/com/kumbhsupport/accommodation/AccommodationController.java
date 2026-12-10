package com.kumbhsupport.accommodation;

import com.kumbhsupport.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Verified Accommodations", description = "Tent cities, Dharamshalas, Bhakta Niwas, and pilgrim shelters")
public class AccommodationController {

    private final AccommodationService service;

    public AccommodationController(AccommodationService service) {
        this.service = service;
    }

    @GetMapping("/api/v1/public/accommodations")
    @Operation(summary = "Search verified pilgrim accommodations across Nashik & Trimbakeshwar")
    public ApiResponse<List<AccommodationDtos.AccommodationDto>> listAccommodations(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String stayType,
            @RequestParam(required = false) Boolean openOnly,
            @RequestParam(required = false) String q
    ) {
        return ApiResponse.ok(service.listAccommodations(city, stayType, openOnly, q));
    }

    @PatchMapping("/api/v1/accommodations/{code}/status")
    @Operation(summary = "Admin / Transport / Police Staff updates accommodation spot availability")
    public ApiResponse<AccommodationDtos.AccommodationDto> updateStatus(
            @PathVariable String code,
            @Valid @RequestBody AccommodationDtos.UpdateAccommodationStatusRequest request
    ) {
        return ApiResponse.ok("Accommodation updated", service.updateStatus(code, request));
    }
}

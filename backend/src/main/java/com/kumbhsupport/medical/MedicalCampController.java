package com.kumbhsupport.medical;

import com.kumbhsupport.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Medical Camps", description = "Medical camps, hospitals, first-aid posts, and live bed updates")
public class MedicalCampController {

    private final MedicalCampService service;

    public MedicalCampController(MedicalCampService service) {
        this.service = service;
    }

    @GetMapping("/api/v1/public/medical-camps")
    @Operation(summary = "List medical camps across Nashik & Trimbakeshwar")
    public ApiResponse<List<MedicalDtos.MedicalCampDto>> listCamps(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String campType,
            @RequestParam(required = false) Boolean openOnly
    ) {
        return ApiResponse.ok(service.listCamps(city, campType, openOnly));
    }

    @PatchMapping("/api/v1/medical-camps/{code}/status")
    @Operation(summary = "Medical Staff / Admin updates live beds, ambulances, and open status")
    public ApiResponse<MedicalDtos.MedicalCampDto> updateStatus(
            @PathVariable String code,
            @Valid @RequestBody MedicalDtos.UpdateMedicalCampStatusRequest request
    ) {
        return ApiResponse.ok("Medical camp updated", service.updateCampStatus(code, request));
    }
}

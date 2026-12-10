package com.kumbhsupport.medical;

import com.kumbhsupport.auth.UserEntity;
import com.kumbhsupport.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Emergency SOS", description = "Submit SOS alerts, track tickets, and manage dispatch")
public class SosController {

    private final SosService sosService;

    public SosController(SosService sosService) {
        this.sosService = sosService;
    }

    @PostMapping("/api/v1/public/sos")
    @Operation(summary = "Submit an Emergency SOS request (works both anonymously and logged in)")
    public ResponseEntity<ApiResponse<MedicalDtos.SosDto>> submitSos(
            @AuthenticationPrincipal UserEntity currentUser,
            @Valid @RequestBody MedicalDtos.CreateSosRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("SOS alert logged", sosService.submitSos(currentUser, request)));
    }

    @GetMapping("/api/v1/public/sos/{ticketCode}")
    @Operation(summary = "Track an SOS ticket status by ticketCode")
    public ApiResponse<MedicalDtos.SosDto> trackSos(@PathVariable String ticketCode) {
        return ApiResponse.ok(sosService.lookupPublicTicket(ticketCode));
    }

    @GetMapping("/api/v1/sos/my")
    @Operation(summary = "List SOS tickets submitted by the authenticated user")
    public ApiResponse<List<MedicalDtos.SosDto>> mySos(@AuthenticationPrincipal UserEntity currentUser) {
        return ApiResponse.ok(sosService.listMySos(currentUser.getId()));
    }

    @GetMapping("/api/v1/sos")
    @Operation(summary = "Medical/Police Staff & Admin SOS dispatch queue")
    public ApiResponse<List<MedicalDtos.SosDto>> listAllForStaff(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String emergencyType
    ) {
        return ApiResponse.ok(sosService.listAllForStaff(city, status, emergencyType));
    }

    @PatchMapping("/api/v1/sos/{ticketCode}")
    @Operation(summary = "Medical/Police Staff & Admin updates SOS ticket status and dispatch notes")
    public ApiResponse<MedicalDtos.SosDto> updateSos(
            @PathVariable String ticketCode,
            @Valid @RequestBody MedicalDtos.UpdateSosStatusRequest request
    ) {
        return ApiResponse.ok("SOS ticket updated", sosService.updateStatus(ticketCode, request));
    }
}

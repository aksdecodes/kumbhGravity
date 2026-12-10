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
@Tag(name = "Lost & Found", description = "Missing/found persons and lost/found belongings portal")
public class LostFoundController {

    private final LostFoundService service;

    public LostFoundController(LostFoundService service) {
        this.service = service;
    }

    @GetMapping("/api/v1/public/lost-found")
    @Operation(summary = "Public searchable Lost & Found board (reporter phone is masked)")
    public ApiResponse<List<MedicalDtos.LostFoundDto>> listPublic(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String reportType,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String q
    ) {
        return ApiResponse.ok(service.searchCases(city, reportType, status, q, true));
    }

    @PostMapping("/api/v1/public/lost-found")
    @Operation(summary = "Submit a Missing/Found Person or Lost/Found Item report")
    public ResponseEntity<ApiResponse<MedicalDtos.LostFoundDto>> submitReport(
            @AuthenticationPrincipal UserEntity currentUser,
            @Valid @RequestBody MedicalDtos.CreateLostFoundRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Report submitted", service.reportCase(currentUser, request)));
    }

    @GetMapping("/api/v1/lost-found/staff")
    @Operation(summary = "Police/Medical Staff & Admin view with unmasked contact phone")
    public ApiResponse<List<MedicalDtos.LostFoundDto>> listForStaff(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String reportType,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String q
    ) {
        return ApiResponse.ok(service.searchCases(city, reportType, status, q, false));
    }

    @PatchMapping("/api/v1/lost-found/{caseCode}")
    @Operation(summary = "Police/Medical Staff & Admin updates Lost & Found case status")
    public ApiResponse<MedicalDtos.LostFoundDto> updateCase(
            @PathVariable String caseCode,
            @Valid @RequestBody MedicalDtos.UpdateLostFoundStatusRequest request
    ) {
        return ApiResponse.ok("Case updated", service.updateCaseStatus(caseCode, request));
    }
}

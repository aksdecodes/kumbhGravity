package com.kumbhsupport.admin;

import com.kumbhsupport.advisory.AdvisoryDto;
import com.kumbhsupport.auth.UserEntity;
import com.kumbhsupport.common.ApiResponse;
import com.kumbhsupport.ghat.GhatDto;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Mela Command & Admin", description = "Command summary, ghat crowd control, advisories, and staff management")
public class AdminController {

    private final AdminDashboardService service;

    public AdminController(AdminDashboardService service) {
        this.service = service;
    }

    @GetMapping("/api/v1/ops/dashboard")
    @Operation(summary = "Operational command summary and recent audit logs for Admin & Staff")
    public ApiResponse<AdminDtos.CommandSummaryDto> dashboardSummary() {
        return ApiResponse.ok(service.getCommandSummary());
    }

    @PatchMapping("/api/v1/ops/ghats/{code}/status")
    @Operation(summary = "Update ghat live crowd level and open status (Admin / Police / Transport)")
    public ApiResponse<GhatDto> updateGhatStatus(
            @AuthenticationPrincipal UserEntity actor,
            @PathVariable String code,
            @Valid @RequestBody AdminDtos.UpdateGhatStatusRequest request
    ) {
        return ApiResponse.ok("Ghat status updated", service.updateGhatStatus(actor, code, request));
    }

    @GetMapping("/api/v1/admin/advisories")
    @Operation(summary = "List all advisories including inactive (Admin only)")
    public ApiResponse<List<AdvisoryDto>> listAllAdvisories() {
        return ApiResponse.ok(service.listAllAdvisories());
    }

    @PostMapping("/api/v1/admin/advisories")
    @Operation(summary = "Publish a new pilgrim advisory or urgent alert (Admin only)")
    public ResponseEntity<ApiResponse<AdvisoryDto>> publishAdvisory(
            @AuthenticationPrincipal UserEntity actor,
            @Valid @RequestBody AdminDtos.CreateAdvisoryRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Advisory published", service.publishAdvisory(actor, request)));
    }

    @PatchMapping("/api/v1/admin/advisories/{id}/toggle")
    @Operation(summary = "Toggle advisory active/inactive status (Admin only)")
    public ApiResponse<AdvisoryDto> toggleAdvisory(
            @AuthenticationPrincipal UserEntity actor,
            @PathVariable Long id
    ) {
        return ApiResponse.ok("Advisory updated", service.toggleAdvisory(actor, id));
    }

    @GetMapping("/api/v1/admin/users")
    @Operation(summary = "List all registered users and staff accounts (Admin only)")
    public ApiResponse<List<AdminDtos.AdminUserDto>> listUsers() {
        return ApiResponse.ok(service.listUsers());
    }

    @PostMapping("/api/v1/admin/users/staff")
    @Operation(summary = "Create a Department Staff or Admin account (Admin only)")
    public ResponseEntity<ApiResponse<AdminDtos.AdminUserDto>> createStaff(
            @AuthenticationPrincipal UserEntity actor,
            @Valid @RequestBody AdminDtos.CreateStaffRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Staff account created", service.createStaffAccount(actor, request)));
    }

    @PatchMapping("/api/v1/admin/users/{id}/active")
    @Operation(summary = "Activate or deactivate a user account (Admin only)")
    public ApiResponse<AdminDtos.AdminUserDto> updateUserActive(
            @AuthenticationPrincipal UserEntity actor,
            @PathVariable Long id,
            @Valid @RequestBody AdminDtos.UpdateUserActiveRequest request
    ) {
        return ApiResponse.ok("User status updated", service.updateUserActive(actor, id, request));
    }
}

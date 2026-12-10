package com.kumbhsupport.pilgrim;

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
@RequestMapping("/api/v1/passes")
@Tag(name = "Pilgrim Group Passes", description = "Create, list, cancel, and verify pilgrim digital group passes")
public class PilgrimPassController {

    private final PilgrimPassService passService;

    public PilgrimPassController(PilgrimPassService passService) {
        this.passService = passService;
    }

    @PostMapping
    @Operation(summary = "Create a digital group pass for the authenticated pilgrim")
    public ResponseEntity<ApiResponse<PassDtos.PilgrimPassDto>> createPass(
            @AuthenticationPrincipal UserEntity user,
            @Valid @RequestBody PassDtos.CreatePassRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Digital group pass issued", passService.createPass(user, request)));
    }

    @GetMapping("/my")
    @Operation(summary = "List passes owned by the authenticated user")
    public ApiResponse<List<PassDtos.PilgrimPassDto>> myPasses(@AuthenticationPrincipal UserEntity user) {
        return ApiResponse.ok(passService.listMyPasses(user.getId()));
    }

    @PatchMapping("/{passCode}/cancel")
    @Operation(summary = "Cancel a pass owned by the authenticated user")
    public ApiResponse<PassDtos.PilgrimPassDto> cancelPass(
            @AuthenticationPrincipal UserEntity user,
            @PathVariable String passCode
    ) {
        return ApiResponse.ok("Pass cancelled", passService.cancelOwnPass(user.getId(), passCode));
    }

    @GetMapping("/verify/{passCode}")
    @Operation(summary = "Staff/Admin lookup of a pilgrim pass by passCode")
    public ApiResponse<PassDtos.PilgrimPassDto> lookupPass(@PathVariable String passCode) {
        return ApiResponse.ok(passService.lookupForVerification(passCode));
    }

    @PatchMapping("/verify/{passCode}")
    @Operation(summary = "Staff/Admin marks a pilgrim pass as VERIFIED")
    public ApiResponse<PassDtos.PilgrimPassDto> verifyPass(@PathVariable String passCode) {
        return ApiResponse.ok("Pass verified", passService.markVerified(passCode));
    }
}

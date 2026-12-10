package com.kumbhsupport.ghat;

import com.kumbhsupport.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/public/ghats")
@Tag(name = "Public Ghats", description = "Nashik and Trimbakeshwar ghats directory and live crowd status")
public class PublicGhatController {

    private final GhatService ghatService;

    public PublicGhatController(GhatService ghatService) {
        this.ghatService = ghatService;
    }

    @GetMapping
    @Operation(summary = "List ghats with optional filters for city, crowdLevel, and openOnly")
    public ApiResponse<List<GhatDto>> listGhats(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String crowdLevel,
            @RequestParam(required = false) Boolean openOnly
    ) {
        return ApiResponse.ok(ghatService.listGhats(city, crowdLevel, openOnly));
    }

    @GetMapping("/summary")
    @Operation(summary = "Get aggregate summary of ghats across Nashik and Trimbakeshwar")
    public ApiResponse<GhatService.GhatSummaryDto> summary() {
        return ApiResponse.ok(ghatService.getSummary());
    }

    @GetMapping("/{code}")
    @Operation(summary = "Get ghat details by unique code")
    public ApiResponse<GhatDto> getGhat(@PathVariable String code) {
        return ApiResponse.ok(ghatService.getByCode(code));
    }
}

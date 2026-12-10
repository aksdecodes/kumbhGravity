package com.kumbhsupport.advisory;

import com.kumbhsupport.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/public")
@Tag(name = "Public Schedules & Advisories", description = "Shahi Snan dates and live pilgrim advisories")
public class PublicScheduleController {

    private final AdvisoryScheduleService service;

    public PublicScheduleController(AdvisoryScheduleService service) {
        this.service = service;
    }

    @GetMapping("/schedules")
    @Operation(summary = "List 2027 Sinhasth Kumbh Mela snan schedules")
    public ApiResponse<List<SnanScheduleDto>> listSchedules(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) Boolean shahiOnly
    ) {
        return ApiResponse.ok(service.listSchedules(city, shahiOnly));
    }

    @GetMapping("/advisories")
    @Operation(summary = "List active public advisories and alerts")
    public ApiResponse<List<AdvisoryDto>> listAdvisories(
            @RequestParam(required = false) String city
    ) {
        return ApiResponse.ok(service.listActiveAdvisories(city));
    }
}

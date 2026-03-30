package com.school.transport.controller;
import com.school.transport.dto.request.ScanRequest;
import com.school.transport.dto.response.ScanResponse;
import com.school.transport.service.ScanService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/scan")
@RequiredArgsConstructor
public class ScanController {
    private final ScanService scanService;
    
    @PostMapping
    public ResponseEntity<ScanResponse> recordScan(@Valid @RequestBody ScanRequest request) {
        return ResponseEntity.ok(scanService.recordScan(request));
    }

    @GetMapping("/today")
    public ResponseEntity<Long> getTodayScans() {
        return ResponseEntity.ok(scanService.getTodayScansCount());
    }
}

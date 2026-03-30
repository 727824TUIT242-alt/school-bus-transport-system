package com.school.transport.dto.request;
import com.school.transport.enums.ScanType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class ScanRequest {
    private Long studentId;
    @NotBlank
    private String busNumber;
    @NotNull
    private ScanType scanType;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private String deviceId;
    private String appVersion;
    private Double confidence;
}

package com.school.transport.dto.response;
import com.school.transport.enums.ScanType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
public class ScanResponse {
    private Long scanId;
    private String studentName;
    private String busNumber;
    private ScanType scanType;
    private LocalDateTime scanTime;
    private Boolean locationValidated;
    private String validationMessage;
}

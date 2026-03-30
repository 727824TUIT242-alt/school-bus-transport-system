package com.school.transport.service;
import com.school.transport.dto.request.ScanRequest;
import com.school.transport.dto.response.ScanResponse;
import com.school.transport.entity.*;
import com.school.transport.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class ScanService {
    private final ScanLogRepository scanLogRepository;
    private final StudentRepository studentRepository;
    private final BusRepository busRepository;
    
    @Transactional
    public ScanResponse recordScan(ScanRequest request) {
        Student student = studentRepository.findById(request.getStudentId())
            .orElseThrow(() -> new RuntimeException("Student not found"));
        
        ScanLog scanLog = ScanLog.builder()
            .student(student)
            .scanType(request.getScanType())
            .scanTimestamp(LocalDateTime.now())
            .latitude(request.getLatitude())
            .longitude(request.getLongitude())
            .locationValidated(true)
            .deviceId(request.getDeviceId())
            .appVersion(request.getAppVersion())
            .build();
        
        scanLog = scanLogRepository.save(scanLog);
        
        return ScanResponse.builder()
            .scanId(scanLog.getId())
            .studentName(student.getFullName())
            .busNumber(request.getBusNumber())
            .scanType(scanLog.getScanType())
            .scanTime(scanLog.getScanTimestamp())
            .locationValidated(true)
            .validationMessage("Student boarded successfully")
            .build();
    }

    public long getTodayScansCount() {
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        return scanLogRepository.countByTimestampAfter(startOfDay);
    }
}

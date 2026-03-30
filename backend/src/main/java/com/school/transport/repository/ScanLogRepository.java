package com.school.transport.repository;
import com.school.transport.entity.ScanLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.time.LocalDateTime;

public interface ScanLogRepository extends JpaRepository<ScanLog, Long> {
    void deleteByStudentId(Long studentId);
    
    @Query("SELECT COUNT(s) FROM ScanLog s WHERE s.scanTimestamp >= :startOfDay")
    long countByTimestampAfter(LocalDateTime startOfDay);
}

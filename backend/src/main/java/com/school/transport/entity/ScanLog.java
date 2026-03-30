package com.school.transport.entity;
import com.school.transport.enums.ScanType;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "scan_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ScanLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;
    @ManyToOne
    @JoinColumn(name = "bus_id")
    private Bus bus;
    @Enumerated(EnumType.STRING)
    private ScanType scanType;
    private LocalDateTime scanTimestamp;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private Boolean locationValidated;
    private String deviceId;
    private String appVersion;
    @PrePersist
    protected void onCreate() {
        if (scanTimestamp == null) {
            scanTimestamp = LocalDateTime.now();
        }
    }
}

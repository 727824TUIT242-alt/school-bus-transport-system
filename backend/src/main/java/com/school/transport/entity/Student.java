package com.school.transport.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "students")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false)
    private String studentCode;
    private String firstName;
    private String lastName;
    private String grade;
    private String parentName;
    private String parentPhone;
    private String parentEmail;
    @Column(unique = true)
    private String qrCodeData;
    @Column(columnDefinition = "TEXT")
    private String faceDescriptor;
    private Boolean isActive = true;
    @Column(updatable = false)
    private LocalDateTime createdAt;
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
    public String getFullName() {
        return firstName + " " + lastName;
    }
}

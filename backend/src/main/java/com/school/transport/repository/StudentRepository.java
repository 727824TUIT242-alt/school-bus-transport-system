package com.school.transport.repository;
import com.school.transport.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByQrCodeData(String qrCodeData);
    Optional<Student> findByStudentCode(String studentCode);
}

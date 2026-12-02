
package com.hospital.repository;

import com.hospital.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface PatientRepository extends JpaRepository<Patient, Integer> {

    // Admission date report
    List<Patient> findByAdmissionDateBetween(
            LocalDate startDate,
            LocalDate endDate
    );

    // Ailment report
    List<Patient> findByAilmentContainingIgnoreCase(String ailment);

    // Doctor report
    List<Patient> findByAssignedDoctorIgnoreCase(String doctorName);

    // Dashboard statistics
    long countByGenderIgnoreCase(String gender);

}

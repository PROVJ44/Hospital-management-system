
package com.hospital.service;

import com.hospital.dto.DashboardResponse;
import com.hospital.entity.Patient;

import java.time.LocalDate;
import java.util.List;

public interface PatientService {

    // CRUD operations
    Patient addPatient(Patient patient);

    List<Patient> getAllPatients();

    Patient getPatientById(Integer id);

    Patient updatePatient(Integer id, Patient patient);

    void deletePatient(Integer id);

    // Report operations
    List<Patient> getPatientsByAdmissionDate(
            LocalDate start,
            LocalDate end
    );

    List<Patient> getPatientsByAilment(String ailment);

    List<Patient> getPatientsByDoctor(String doctor);

    // Dashboard operation
    DashboardResponse getDashboardStatistics();
}

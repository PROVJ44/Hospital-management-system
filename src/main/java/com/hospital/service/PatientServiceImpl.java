
package com.hospital.service;

import com.hospital.dto.DashboardResponse;
import com.hospital.entity.Patient;
import com.hospital.repository.PatientRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class PatientServiceImpl implements PatientService {

    private final PatientRepository patientRepository;

    public PatientServiceImpl(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    // CREATE
    @Override
    public Patient addPatient(Patient patient) {
        validatePatient(patient);
        return patientRepository.save(patient);
    }

    // READ ALL
    @Override
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    // READ BY ID
    @Override
    public Patient getPatientById(Integer id) {
        return patientRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Patient not found with ID: " + id));
    }

    // UPDATE
    @Override
    public Patient updatePatient(Integer id, Patient patient) {

        Patient existingPatient = getPatientById(id);
        validatePatient(patient);

        existingPatient.setPatientName(patient.getPatientName());
        existingPatient.setAge(patient.getAge());
        existingPatient.setGender(patient.getGender());
        existingPatient.setAdmissionDate(patient.getAdmissionDate());
        existingPatient.setAilment(patient.getAilment());
        existingPatient.setAssignedDoctor(patient.getAssignedDoctor());
        existingPatient.setDepartment(patient.getDepartment());

        return patientRepository.save(existingPatient);
    }

    // DELETE
    @Override
    public void deletePatient(Integer id) {
        Patient patient = getPatientById(id);
        patientRepository.delete(patient);
    }

    // REPORT: ADMISSION DATE
    @Override
    public List<Patient> getPatientsByAdmissionDate(
            LocalDate start, LocalDate end) {

        if (start == null || end == null || start.isAfter(end)) {
            throw new IllegalArgumentException(
                    "Invalid admission date range");
        }

        return patientRepository.findByAdmissionDateBetween(start, end);
    }

    // REPORT: AILMENT
    @Override
    public List<Patient> getPatientsByAilment(String ailment) {

        if (ailment == null || ailment.isBlank()) {
            throw new IllegalArgumentException(
                    "Ailment cannot be empty");
        }

        return patientRepository
                .findByAilmentContainingIgnoreCase(ailment.trim());
    }

    // REPORT: DOCTOR
    @Override
    public List<Patient> getPatientsByDoctor(String doctor) {

        if (doctor == null || doctor.isBlank()) {
            throw new IllegalArgumentException(
                    "Doctor cannot be empty");
        }

        return patientRepository
                .findByAssignedDoctorIgnoreCase(doctor.trim());
    }

    // DASHBOARD STATISTICS
    @Override
    public DashboardResponse getDashboardStatistics() {

        List<Patient> patients = patientRepository.findAll();

        long totalPatients = patients.size();

        long malePatients = patients.stream()
                .filter(p -> "Male".equalsIgnoreCase(p.getGender()))
                .count();

        long femalePatients = patients.stream()
                .filter(p -> "Female".equalsIgnoreCase(p.getGender()))
                .count();

        // Group patients by doctor
        Map<String, Long> patientsByDoctor = patients.stream()
                .filter(p -> p.getAssignedDoctor() != null
                        && !p.getAssignedDoctor().isBlank())
                .collect(Collectors.groupingBy(
                        Patient::getAssignedDoctor,
                        TreeMap::new,
                        Collectors.counting()
                ));

        // Group patients by department
        Map<String, Long> patientsByDepartment = patients.stream()
                .filter(p -> p.getDepartment() != null
                        && !p.getDepartment().isBlank())
                .collect(Collectors.groupingBy(
                        Patient::getDepartment,
                        TreeMap::new,
                        Collectors.counting()
                ));

        return new DashboardResponse(
                totalPatients,
                malePatients,
                femalePatients,
                patientsByDoctor,
                patientsByDepartment
        );
    }

    // VALIDATION
    private void validatePatient(Patient patient) {

        if (patient.getPatientName() == null ||
                patient.getPatientName().isBlank()) {
            throw new IllegalArgumentException(
                    "Patient name cannot be empty");
        }

        if (patient.getAge() == null ||
                patient.getAge() < 0 ||
                patient.getAge() > 120) {
            throw new IllegalArgumentException(
                    "Patient age must be between 0 and 120");
        }

        if (patient.getGender() == null ||
                patient.getGender().isBlank()) {
            throw new IllegalArgumentException(
                    "Gender cannot be empty");
        }

        if (patient.getAdmissionDate() == null) {
            throw new IllegalArgumentException(
                    "Admission date is required");
        }

        if (patient.getAilment() == null ||
                patient.getAilment().isBlank()) {
            throw new IllegalArgumentException(
                    "Ailment cannot be empty");
        }

        if (patient.getAssignedDoctor() == null ||
                patient.getAssignedDoctor().isBlank()) {
            throw new IllegalArgumentException(
                    "Assigned doctor cannot be empty");
        }

        if (patient.getDepartment() == null ||
                patient.getDepartment().isBlank()) {
            throw new IllegalArgumentException(
                    "Department cannot be empty");
        }
    }
}

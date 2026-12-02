
package com.hospital.controller;

import com.hospital.dto.DashboardResponse;
import com.hospital.entity.Patient;
import com.hospital.service.PatientService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/patients")
@CrossOrigin(origins = "*")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    // CREATE PATIENT
    @PostMapping
    public ResponseEntity<Patient> addPatient(
            @Valid @RequestBody Patient patient) {

        Patient savedPatient = patientService.addPatient(patient);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedPatient);
    }

    // GET ALL PATIENTS
    @GetMapping
    public ResponseEntity<List<Patient>> getAllPatients() {

        return ResponseEntity.ok(
                patientService.getAllPatients()
        );
    }

    // GET PATIENT BY ID
    @GetMapping("/{patientId}")
    public ResponseEntity<Patient> getPatientById(
            @PathVariable Integer patientId) {

        return ResponseEntity.ok(
                patientService.getPatientById(patientId)
        );
    }

    // UPDATE PATIENT
    @PutMapping("/{patientId}")
    public ResponseEntity<Patient> updatePatient(
            @PathVariable Integer patientId,
            @Valid @RequestBody Patient patient) {

        return ResponseEntity.ok(
                patientService.updatePatient(patientId, patient)
        );
    }

    // DELETE PATIENT
    @DeleteMapping("/{patientId}")
    public ResponseEntity<Void> deletePatient(
            @PathVariable Integer patientId) {

        patientService.deletePatient(patientId);

        return ResponseEntity.noContent().build();
    }

    // REPORT: ADMISSIONS BY DATE
    @GetMapping("/reports/admissions")
    public ResponseEntity<List<Patient>> getAdmissionsByDate(
            @RequestParam LocalDate start,
            @RequestParam LocalDate end) {

        return ResponseEntity.ok(
                patientService.getPatientsByAdmissionDate(start, end)
        );
    }

    // REPORT: PATIENTS BY AILMENT
    @GetMapping("/reports/ailment")
    public ResponseEntity<List<Patient>> getPatientsByAilment(
            @RequestParam String ailment) {

        return ResponseEntity.ok(
                patientService.getPatientsByAilment(ailment)
        );
    }

    // REPORT: PATIENTS BY DOCTOR
    @GetMapping("/reports/doctor")
    public ResponseEntity<List<Patient>> getPatientsByDoctor(
            @RequestParam String doctor) {

        return ResponseEntity.ok(
                patientService.getPatientsByDoctor(doctor)
        );
    }

    // DASHBOARD STATISTICS
    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> getDashboardStatistics() {

        return ResponseEntity.ok(
                patientService.getDashboardStatistics()
        );
    }
}


package com.hospital.dto;

import java.util.Map;

public class DashboardResponse {

    private long totalPatients;
    private long malePatients;
    private long femalePatients;

    private Map<String, Long> patientsByDoctor;
    private Map<String, Long> patientsByDepartment;

    public DashboardResponse() {
    }

    public DashboardResponse(
            long totalPatients,
            long malePatients,
            long femalePatients,
            Map<String, Long> patientsByDoctor,
            Map<String, Long> patientsByDepartment) {

        this.totalPatients = totalPatients;
        this.malePatients = malePatients;
        this.femalePatients = femalePatients;
        this.patientsByDoctor = patientsByDoctor;
        this.patientsByDepartment = patientsByDepartment;
    }

    public long getTotalPatients() {
        return totalPatients;
    }

    public void setTotalPatients(long totalPatients) {
        this.totalPatients = totalPatients;
    }

    public long getMalePatients() {
        return malePatients;
    }

    public void setMalePatients(long malePatients) {
        this.malePatients = malePatients;
    }

    public long getFemalePatients() {
        return femalePatients;
    }

    public void setFemalePatients(long femalePatients) {
        this.femalePatients = femalePatients;
    }

    public Map<String, Long> getPatientsByDoctor() {
        return patientsByDoctor;
    }

    public void setPatientsByDoctor(Map<String, Long> patientsByDoctor) {
        this.patientsByDoctor = patientsByDoctor;
    }

    public Map<String, Long> getPatientsByDepartment() {
        return patientsByDepartment;
    }

    public void setPatientsByDepartment(
            Map<String, Long> patientsByDepartment) {
        this.patientsByDepartment = patientsByDepartment;
    }
}

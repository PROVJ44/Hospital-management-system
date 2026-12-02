
const API_URL = "/api/v1/patients";

let patientModal;

// Run when the page loads
document.addEventListener("DOMContentLoaded", () => {
    patientModal = new bootstrap.Modal(
        document.getElementById("patientModal")
    );

    loadPatients();
    loadDashboard();
});

// --------------------------------------------------
// LOAD ALL PATIENTS
// --------------------------------------------------

async function loadPatients() {
    const tableBody = document.getElementById("patientTableBody");

    tableBody.replaceChildren();

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load patients");
        }

        const patients = await response.json();

        if (patients.length === 0) {
            showTableMessage("No patients found.");
            return;
        }

        patients.forEach(patient => {
            displayPatient(patient);
        });

    } catch (error) {
        console.error(error);
        showTableMessage("Error loading patients.");
    }
}

// --------------------------------------------------
// DISPLAY A SINGLE PATIENT
// --------------------------------------------------

function displayPatient(patient) {
    const tableBody = document.getElementById("patientTableBody");

    const row = document.createElement("tr");

    const values = [
        patient.patientId,
        patient.patientName,
        patient.age,
        patient.gender,
        patient.admissionDate,
        patient.ailment,
        patient.assignedDoctor,
        patient.department
    ];

    values.forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value ?? "-";
        row.appendChild(cell);
    });

    const actionCell = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "btn btn-sm btn-warning me-2";
    editButton.addEventListener("click", () => {
        editPatient(patient.patientId);
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "btn btn-sm btn-danger";
    deleteButton.addEventListener("click", () => {
        deletePatient(patient.patientId);
    });

    actionCell.appendChild(editButton);
    actionCell.appendChild(deleteButton);

    row.appendChild(actionCell);
    tableBody.appendChild(row);
}

// --------------------------------------------------
// SHOW TABLE MESSAGE
// --------------------------------------------------

function showTableMessage(message) {
    const tableBody = document.getElementById("patientTableBody");

    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 9;
    cell.className = "text-center text-muted";
    cell.textContent = message;

    row.appendChild(cell);
    tableBody.replaceChildren(row);
}

// --------------------------------------------------
// RESET PATIENT FORM
// --------------------------------------------------

function resetPatientForm() {
    document.getElementById("patientForm").reset();
    document.getElementById("patientId").value = "";

    document.getElementById("patientModalLabel").textContent =
        "Add Patient";
}

// --------------------------------------------------
// ADD OR UPDATE PATIENT
// --------------------------------------------------

document.getElementById("patientForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const patientId = document.getElementById("patientId").value;

        const patient = {
            patientName: document.getElementById("patientName").value.trim(),
            age: Number(document.getElementById("age").value),
            gender: document.getElementById("gender").value,
            admissionDate: document.getElementById("admissionDate").value,
            ailment: document.getElementById("ailment").value.trim(),
            assignedDoctor: document.getElementById("assignedDoctor").value.trim(),
            department: document.getElementById("department").value
        };

        try {
            const url = patientId
                ? `${API_URL}/${patientId}`
                : API_URL;

            const method = patientId ? "PUT" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(patient)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Unable to save patient");
            }

            alert(
                patientId
                    ? "Patient updated successfully!"
                    : "Patient added successfully!"
            );

            patientModal.hide();
            resetPatientForm();

            loadPatients();
            loadDashboard();

        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    });

// --------------------------------------------------
// EDIT PATIENT
// --------------------------------------------------

async function editPatient(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Unable to fetch patient details");
        }

        const patient = await response.json();

        document.getElementById("patientId").value =
            patient.patientId;

        document.getElementById("patientName").value =
            patient.patientName;

        document.getElementById("age").value =
            patient.age;

        document.getElementById("gender").value =
            patient.gender;

        document.getElementById("admissionDate").value =
            patient.admissionDate;

        document.getElementById("ailment").value =
            patient.ailment;

        document.getElementById("assignedDoctor").value =
            patient.assignedDoctor;

        document.getElementById("department").value =
            patient.department || "";

        document.getElementById("patientModalLabel").textContent =
            "Edit Patient";

        patientModal.show();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// --------------------------------------------------
// DELETE PATIENT
// --------------------------------------------------

async function deletePatient(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this patient?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete patient");
        }

        alert("Patient deleted successfully!");

        loadPatients();
        loadDashboard();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// --------------------------------------------------
// LOAD DASHBOARD STATISTICS
// --------------------------------------------------

async function loadDashboard() {
    try {
        const response = await fetch(`${API_URL}/dashboard`);

        if (!response.ok) {
            throw new Error("Unable to load dashboard");
        }

        const data = await response.json();

        document.getElementById("totalPatients").textContent =
            data.totalPatients ?? 0;

        document.getElementById("malePatients").textContent =
            data.malePatients ?? 0;

        document.getElementById("femalePatients").textContent =
            data.femalePatients ?? 0;

        displayStatistics(
            "doctorStats",
            data.patientsByDoctor,
            "No doctor statistics available."
        );

        displayStatistics(
            "departmentStats",
            data.patientsByDepartment,
            "No department statistics available."
        );

    } catch (error) {
        console.error(error);

        document.getElementById("doctorStats").textContent =
            "Unable to load statistics.";

        document.getElementById("departmentStats").textContent =
            "Unable to load statistics.";
    }
}

// --------------------------------------------------
// DISPLAY DOCTOR / DEPARTMENT STATISTICS
// --------------------------------------------------

function displayStatistics(elementId, statistics, emptyMessage) {
    const container = document.getElementById(elementId);

    container.replaceChildren();

    if (!statistics || Object.keys(statistics).length === 0) {
        const message = document.createElement("p");
        message.className = "text-muted";
        message.textContent = emptyMessage;
        container.appendChild(message);
        return;
    }

    Object.entries(statistics).forEach(([name, count]) => {
        const row = document.createElement("div");
        row.className =
            "d-flex justify-content-between align-items-center border-bottom py-2";

        const label = document.createElement("span");
        label.textContent = name;

        const value = document.createElement("strong");
        value.textContent = count;

        row.appendChild(label);
        row.appendChild(value);

        container.appendChild(row);
    });
}

// --------------------------------------------------
// REPORT: FILTER BY ADMISSION DATE
// --------------------------------------------------

async function filterByDate() {
    const start = document.getElementById("startDate").value;
    const end = document.getElementById("endDate").value;

    if (!start || !end) {
        alert("Please select both start and end dates.");
        return;
    }

    const params = new URLSearchParams({ start, end });

    await loadReport(
        `${API_URL}/reports/admissions?${params.toString()}`
    );
}

// --------------------------------------------------
// REPORT: FILTER BY AILMENT
// --------------------------------------------------

async function filterByAilment() {
    const ailment = document.getElementById("ailmentSearch").value.trim();

    if (!ailment) {
        alert("Please enter an ailment.");
        return;
    }

    const params = new URLSearchParams({ ailment });

    await loadReport(
        `${API_URL}/reports/ailment?${params.toString()}`
    );
}

// --------------------------------------------------
// REPORT: FILTER BY DOCTOR
// --------------------------------------------------

async function filterByDoctor() {
    const doctor = document.getElementById("doctorSearch").value.trim();

    if (!doctor) {
        alert("Please enter a doctor name.");
        return;
    }

    const params = new URLSearchParams({ doctor });

    await loadReport(
        `${API_URL}/reports/doctor?${params.toString()}`
    );
}

// --------------------------------------------------
// LOAD REPORT RESULTS
// --------------------------------------------------

async function loadReport(url) {
    const tableBody = document.getElementById("patientTableBody");

    tableBody.replaceChildren();

    try {
        const response = await fetch(url);

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || "Unable to generate report");
        }

        const patients = await response.json();

        if (patients.length === 0) {
            showTableMessage("No matching patients found.");
            return;
        }

        patients.forEach(patient => {
            displayPatient(patient);
        });

    } catch (error) {
        console.error(error);
        showTableMessage(error.message);
    }

    function clearFilters() {
        // Clear all filter input fields
        document.getElementById("startDate").value = "";
        document.getElementById("endDate").value = "";
        document.getElementById("ailmentSearch").value = "";
        document.getElementById("doctorSearch").value = "";

        // Reload all patients
        loadPatients();

        // Refresh dashboard statistics
        loadDashboard();
    }
}

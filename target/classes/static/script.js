
const API_URL = "/api/v1/patients";
let patientModal;

// =====================================
// INITIALIZATION
// =====================================

document.addEventListener("DOMContentLoaded", () => {
    const modalElement = document.getElementById("patientModal");

    patientModal = new bootstrap.Modal(modalElement);

    loadPatients();
    loadDashboard();

    document.getElementById("patientForm")
        .addEventListener("submit", savePatient);
});

// =====================================
// LOAD PATIENTS
// =====================================

async function loadPatients() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load patients");
        }

        const patients = await response.json();
        displayPatients(patients);

    } catch (error) {
        console.error(error);
        showTableMessage("Unable to load patients.");
    }
}

// =====================================
// DISPLAY PATIENTS
// =====================================

function displayPatients(patients) {
    const tableBody = document.getElementById("patientTableBody");

    tableBody.innerHTML = "";

    if (!patients || patients.length === 0) {
        showTableMessage("No patient records found.");
        return;
    }

    patients.forEach(patient => {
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
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.className = "btn btn-sm btn-primary me-2";
        editButton.textContent = "Edit";
        editButton.onclick = () => editPatient(patient.patientId);

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn btn-sm btn-danger";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deletePatient(patient.patientId);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        tableBody.appendChild(row);
    });
}

function showTableMessage(message) {
    document.getElementById("patientTableBody").innerHTML = `
        <tr>
            <td colspan="9" class="text-center">${message}</td>
        </tr>
    `;
}

// =====================================
// RESET FORM
// =====================================

function resetPatientForm() {
    document.getElementById("patientForm").reset();
    document.getElementById("patientId").value = "";

    document.getElementById("patientModalLabel").textContent =
        "Add Patient";
}

// =====================================
// SAVE PATIENT
// =====================================

async function savePatient(event) {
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
        const response = await fetch(
            patientId ? `${API_URL}/${patientId}` : API_URL,
            {
                method: patientId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(patient)
            }
        );

        if (!response.ok) {
            const error = await response.json().catch(() => null);
            throw new Error(error?.message || "Unable to save patient");
        }

        alert(patientId
            ? "Patient updated successfully!"
            : "Patient added successfully!"
        );

        patientModal.hide();
        resetPatientForm();

        await loadPatients();
        await loadDashboard();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// =====================================
// EDIT PATIENT
// =====================================

async function editPatient(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Patient not found");
        }

        const patient = await response.json();

        document.getElementById("patientId").value = patient.patientId;
        document.getElementById("patientName").value = patient.patientName;
        document.getElementById("age").value = patient.age;
        document.getElementById("gender").value = patient.gender;
        document.getElementById("admissionDate").value = patient.admissionDate;
        document.getElementById("ailment").value = patient.ailment;
        document.getElementById("assignedDoctor").value = patient.assignedDoctor;
        document.getElementById("department").value = patient.department;

        document.getElementById("patientModalLabel").textContent =
            "Edit Patient";

        patientModal.show();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// =====================================
// DELETE PATIENT
// =====================================

async function deletePatient(id) {
    if (!confirm("Are you sure you want to delete this patient?")) {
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

        await loadPatients();
        await loadDashboard();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// =====================================
// DASHBOARD
// =====================================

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

        displayStatistics("doctorStats", data.patientsByDoctor);
        displayStatistics("departmentStats", data.patientsByDepartment);

    } catch (error) {
        console.error("Dashboard error:", error);
    }
}

function displayStatistics(elementId, statistics) {
    const container = document.getElementById(elementId);

    container.innerHTML = "";

    const entries = Object.entries(statistics || {});

    if (entries.length === 0) {
        container.textContent = "No data available";
        return;
    }

    entries.forEach(([name, count]) => {
        const item = document.createElement("div");
        item.className = "d-flex justify-content-between mb-2";

        const nameElement = document.createElement("span");
        nameElement.textContent = name;

        const countElement = document.createElement("strong");
        countElement.textContent = count;

        item.appendChild(nameElement);
        item.appendChild(countElement);
        container.appendChild(item);
    });
}

// =====================================
// FILTER BY DATE
// =====================================

async function filterByDate() {
    const start = document.getElementById("startDate").value;
    const end = document.getElementById("endDate").value;

    if (!start || !end) {
        alert("Please select both dates.");
        return;
    }

    if (start > end) {
        alert("Start date cannot be after end date.");
        return;
    }

    await loadReport(
        `${API_URL}/reports/admissions?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`
    );
}

// =====================================
// FILTER BY AILMENT
// =====================================

async function filterByAilment() {
    const ailment = document.getElementById("ailmentSearch").value.trim();

    if (!ailment) {
        alert("Please enter an ailment.");
        return;
    }

    await loadReport(
        `${API_URL}/reports/ailment?ailment=${encodeURIComponent(ailment)}`
    );
}

// =====================================
// FILTER BY DOCTOR
// =====================================

async function filterByDoctor() {
    const doctor = document.getElementById("doctorSearch").value.trim();

    if (!doctor) {
        alert("Please enter a doctor's name.");
        return;
    }

    await loadReport(
        `${API_URL}/reports/doctor?doctor=${encodeURIComponent(doctor)}`
    );
}

// =====================================
// LOAD REPORT
// =====================================

async function loadReport(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to generate report");
        }

        const patients = await response.json();
        displayPatients(patients);

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// =====================================
// CLEAR ALL FILTERS
// =====================================

async function clearFilters() {
    // Clear date fields
    document.getElementById("startDate").value = "";
    document.getElementById("endDate").value = "";

    // Clear search fields
    document.getElementById("ailmentSearch").value = "";
    document.getElementById("doctorSearch").value = "";

    // Restore the complete patient list
    await loadPatients();

    // Refresh dashboard
    await loadDashboard();
    window.clearFilters = async function () {
        document.getElementById("startDate").value = "";
        document.getElementById("endDate").value = "";
        document.getElementById("ailmentSearch").value = "";
        document.getElementById("doctorSearch").value = "";

        await loadPatients();
        await loadDashboard();

        console.log("Filters cleared successfully");
    };
}

# 🏥 Hospital Management System

A web-based **Hospital Management System (HMS)** developed using Java, Spring Boot, MySQL, HTML, CSS, JavaScript, and Bootstrap. The application simplifies patient record management, provides hospital statistics through an interactive dashboard, and generates patient reports.

---

## 📸 Screenshots

### 1. Dashboard
<!-- Replace with your dashboard screenshot -->
![Dashboard](screenshots/dashboard.png)

### 2. Patient Management
<!-- Replace with your patient management screenshot -->
![Patient Management](screenshots/patient-management.png)

### 3. Reports
<!-- Replace with your reports screenshot -->
![Reports](screenshots/reports.png)

---

## ✨ Features

### 📊 Dashboard
- View total number of patients.
- Monitor male and female patient statistics.
- View patient distribution by doctor.
- View patient distribution by department.

### 👨‍⚕️ Patient Management
- Add new patient records.
- View all registered patients.
- Update existing patient information.
- Delete patient records.
- Store patient details in MySQL.

### 📑 Reports
- Filter patient admissions by date range.
- Search patients by ailment.
- Filter patients by assigned doctor.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | Backend framework |
| Spring Data JPA | Database operations |
| Hibernate | ORM |
| MySQL 8 | Database |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Bootstrap | Responsive UI |
| Maven | Build management |
| REST API | Backend communication |

---

## 📂 Project Structure

```text
HospitalManagementSystem/
│
├── src/
│   └── main/
│       ├── java/com/hospital/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── entity/
│       │   ├── exception/
│       │   ├── repository/
│       │   ├── service/
│       │   └── HospitalManagementSystemApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── style.css
│           │   └── script.js
│           │
│           └── application.properties
│
├── pom.xml
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Java 21 or later
- MySQL 8
- Maven
- IntelliJ IDEA or any Java IDE

### 1. Clone the Repository

```bash
git clone https://github.com/PROVJ44/Hospital-management-system.git
```

### 2. Open the Project

Open the cloned project in IntelliJ IDEA.

### 3. Create the Database

Execute the following SQL command in MySQL:

```sql
CREATE DATABASE hospital_db;
```

### 4. Configure Database Connection

Open `src/main/resources/application.properties` and configure:

```properties
spring.application.name=HospitalManagementSystem

server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/hospital_db
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Replace `YOUR_MYSQL_PASSWORD` with your MySQL password.

**Important:** Never upload actual database credentials to GitHub.

### 5. Run the Application

Using Maven Wrapper on Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Alternatively:

```bash
mvn spring-boot:run
```

### 6. Access the Application

Open your browser and visit:

```text
http://localhost:8080/
```

---

## 🔗 REST API Endpoints

**Base URL:** `/api/v1/patients`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all patients |
| GET | `/{id}` | Retrieve patient by ID |
| POST | `/` | Add a new patient |
| PUT | `/{id}` | Update patient details |
| DELETE | `/{id}` | Delete a patient |
| GET | `/dashboard` | Retrieve dashboard statistics |
| GET | `/reports/admissions` | Filter admission reports |
| GET | `/reports/ailment` | Filter by ailment |
| GET | `/reports/doctor` | Filter by doctor |

---

## 🚀 Future Enhancements

- User authentication and authorization.
- Doctor and staff management.
- Appointment scheduling.
- Billing and payment management.
- Cloud deployment.

---

## 👨‍💻 Author

**Vinyas Jain**

GitHub: [@PROVJ44](https://github.com/PROVJ44)
Deployment link: (https://hospital-management-system-1-21vh.onrender.com/)

---

⭐ If you find this project useful, consider giving the repository a star!
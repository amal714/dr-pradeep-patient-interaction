# Dr. Pradeep V.R. - Patient Interaction Platform

A dedicated patient interaction and practice management platform for **Dr. Pradeep V.R.** (Consultant Nephrologist). Built with a modern **Spring Boot 3.x** REST API backend and a responsive **React 19 + TypeScript + Tailwind CSS** frontend.

---

## 👨‍⚕️ About Dr. Pradeep V.R.

- **Specialty:** Consultant Nephrologist (Kidney Specialist)
- **Academic Qualifications:**
  - **MBBS** — Government Medical College Calicut
  - **MD (General Medicine)** — Government Medical College Calicut
  - **DM (Nephrology)** — Government Medical College Calicut
  *(All 3 degrees from Government Medical College Calicut)*
- **Primary Clinical Practice:**
  - **Aster MIMS Kannur (Primary Centre):** Chala East, Kannur, Kerala (+91 497 662 1000 / 282 5555)
  - **HNC Hospitals (Weekly Schedule):** Mattannur / Kuthuparamba, Kannur
  - **Tely Medical Centre Ltd:** Thiruvangad, Thalassery (+91 490 2342658, 2341944, 2328900)
  - **Prabha Poly Clinic:** Thalassery-Mysore Road, Koothuparamba (+91 490 236 1234)
- **Social Media:** [Facebook Profile (pradeep.vr.77)](https://www.facebook.com/pradeep.vr.77/)

---

## 🌟 Key Features

1. **Homepage:**
   - Complete doctor qualifications, credentials, and background showcase.
   - Comprehensive directory of all 4 consultation locations with direct phone dials, maps, and appointment links.
   - Core nephrology clinical care domains (CKD, Dialysis, Glomerular Diseases, Hypertension, ICU Nephrology).

2. **Patient Registration & Login Portal:**
   - Patient registration capturing Name, 10-digit Mobile Number, Age, Native City/Place, and Gender.
   - Double password confirmation with prominent notification:
     > *"Once you forget the password, you will have to contact admin, so keep it carefully."*
   - Patient Login using Mobile Number and Password.

3. **Patient Interaction Dashboard:**
   - Structured text inquiry submission: Main Subject, Detailed Symptoms, Symptoms Duration, Current Medications.
   - Real-time status tracking: **"Awaiting Doctor's Review"** vs **"Doctor Responded"**.
   - Review Dr. Pradeep's personal clinical guidance and instructions.

4. **Doctor Administrative Portal:**
   - Secure login for Dr. Pradeep V.R. (Default seeded admin mobile: `1111111111`, password: `password`).
   - Clinical triage metrics: Total Registered Patients, Pending Inquiries, Answered Inquiries, Total Inquiries.
   - Search & Filter by status (`ALL`, `PENDING`, `ANSWERED`) or patient demographics (Name, Phone, City).
   - In-depth Review & Respond modal to draft and deliver clinical advice to patients.
   - **Admin Password Reset Tool:** Enables the doctor/clinic administrator to reset passwords for patients who reach out after forgetting their credentials.

5. **"Clear Your Concerns" (Generative AI Assistant):**
   - Instant 24/7 AI-powered health guidance powered by the **Google Gemini Free API** (`gemini-1.5-flash`).
   - Nephrology clinical guardrails formulated for Dr. Pradeep V.R.'s practice (Creatinine/eGFR guidance, low-potassium/low-sodium renal diets, dialysis care, edema warnings).
   - Acute emergency detection (red-flag symptoms like severe breathlessness, chest pain, anuria) with immediate hospital emergency casualty dial links.
   - 1-click clinical escalation: transfer questions and AI summaries directly into a formal doctor inquiry.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Spring Boot 3.3.4, Java 17, Spring Data JPA, Spring Security 6, JJWT 0.12.6, SpringDoc OpenAPI 2.6 |
| **AI Layer** | Google Gemini Free API (`gemini-1.5-flash`), RestClient integration, clinical prompt guardrails |
| **Caching Layer** | Redis 7 (Production / Docker) / In-Memory Cache (Local Dev & Test) via Spring Cache |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, Axios |
| **Database** | In-Memory H2 (Local dev & test) / PostgreSQL 16 (Production & Docker) |
| **DevOps / CI/CD** | GitHub Actions (`.github/workflows/ci-cd.yml`), Docker multi-stage builds, Docker Compose |

---

## 🚀 Getting Started

### Prerequisites
- **Java 17+** (OpenJDK or Temurin)
- **Apache Maven 3.8+**
- **Node.js 20+** and **npm**
- **Docker & Docker Compose** (Optional, for containerized run)

---

### Option 1: Running Locally (Development Mode)

#### 1. Start Spring Boot Backend
```bash
cd backend
mvn spring-boot:run
```
- Backend runs at: `http://localhost:8080`
- Swagger API Docs: `http://localhost:8080/swagger-ui.html`
- H2 Web Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:patientdb`, User: `sa`, Password: empty)

#### 2. Start Frontend
In a new terminal:
```bash
cd frontend
npm install
npm run dev
```
- Frontend application runs at: `http://localhost:5173`

---

### Option 2: Running with Docker Compose (Production Stack)

To run the complete production environment (PostgreSQL + Spring Boot Backend + Nginx Frontend):
```bash
docker-compose up --build
```
- Web Application: `http://localhost`
- Backend API: `http://localhost:8080`
- PostgreSQL: `localhost:5432`

---

## 🔒 Default Credentials

| Portal | Mobile Number | Password | Role |
| :--- | :--- | :--- | :--- |
| **Doctor Admin** | `1111111111` | `password` | `ROLE_DOCTOR_ADMIN` |
| **Patient** | Register any 10-digit mobile | Set on registration | `ROLE_PATIENT` |

---

## 🧪 Testing

### Backend Unit & Integration Tests
```bash
cd backend
mvn clean test
```
All tests execute against an automated test container/H2 database, verifying JWT authentication, registration validation, duplicate phone rejection, consultation submission, doctor reply delivery, and administrative password reset workflows.

### Frontend Typecheck & Build
```bash
cd frontend
npm run build
```
Executes TypeScript compilation (`tsc -b`) and Vite production bundle generation.

---

## 🔄 CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/ci-cd.yml`) automatically executes on every push and pull request to `main`:
1. **Backend Job:** Configures JDK 17, caches Maven artifacts, and runs `mvn clean test` and `mvn package`.
2. **Frontend Job:** Sets up Node.js 20, caches npm packages, executes TypeScript verification, and runs `npm run build`.

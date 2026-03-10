<div align="center">

<img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Hospital.png" alt="Hospital" width="120" />

# Smart Clinic System

### 🎓 Academic Software Engineering Project

<p>
  A full-stack, role-based clinic appointment booking web application — built to eliminate scheduling chaos in small medical clinics. Patients, Doctors, and Admins each operate in their own scoped environment with zero overlap.
</p>

<br/>

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

<br/>

![Status](https://img.shields.io/badge/Status-In_Development-orange?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![University](https://img.shields.io/badge/Type-Academic_Project-purple?style=flat-square)
![Jira](https://img.shields.io/badge/Tracked_on-Jira-0052CC?style=flat-square&logo=jira)

</div>

---

<br/>

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Bookmark%20Tabs.png" width="30" /> Table of Contents

- [About the Project](#-about-the-project)
- [The Problem We're Solving](#-the-problem-were-solving)
- [System Users & Roles](#-system-users--roles)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Database Design](#-database-design)
- [API Reference](#-api-reference)
- [Business Rules](#-business-rules)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Development Sprints](#-development-sprints)
- [Team](#-team)
- [Academic Context](#-academic-context)

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Glowing%20Star.png" width="30" /> About the Project

**Smart Clinic System** is a university software engineering capstone project that demonstrates a production-grade, full-stack web application following modern industry standards. The system allows patients to browse doctors and book appointments, doctors to manage their daily schedule, and admins to oversee the entire clinic operation — all enforced through role-based access control.

> *"Built not just to pass — built to be production-ready."*

<br/>

| | |
|---|---|
| 🏥 **Domain** | Healthcare / Clinic Management |
| 🧑‍💻 **Type** | Full-Stack Web Application |
| 🔐 **Auth** | JWT + Role-Based Access Control |
| 🗄️ **Database** | Relational (PostgreSQL) |
| 📐 **Architecture** | Layered (MVC + Repository Pattern) |
| 🌐 **Frontend** | React SPA with Context API |
| ⚙️ **Backend** | RESTful API with Node.js + Express |

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Symbols/Warning.png" width="30" /> The Problem We're Solving

Small clinics in Egypt — and across the region — still rely on **phone calls, WhatsApp messages, and paper notebooks** to manage patient appointments. This leads to:

| Problem | Impact |
|---------|--------|
| 📋 Double bookings | Two patients arrive for the same slot |
| 🕐 No real-time schedule view | Doctors don't know their day until they walk in |
| 🔓 No access control | Any staff can modify any patient's record |
| 📉 Manual errors | Paper records lost, illegible, or impossible to search |
| ❌ No cancellation flow | Cancelled slots stay blocked, wasting doctor time |

**Smart Clinic System** replaces all of this with a clean, role-scoped digital platform. Slot conflict is enforced at the database level — not just the application level.

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Busts%20in%20Silhouette.png" width="30" /> System Users & Roles

The system has three distinct roles. Each role has a completely scoped experience — they see different pages, call different endpoints, and are blocked from accessing anything outside their role.

<br/>

<table>
<tr>
<td align="center" width="33%">

<img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Person%20Raising%20Hand.png" width="80" /><br/>

### 🙋 Patient

**The primary end-user**

- Register and log in securely
- Browse all available doctors
- Filter by medical specialization
- View doctor profiles and open slots
- Book an available time slot
- Track appointment status live
- Cancel scheduled appointments

</td>
<td align="center" width="33%">

<img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Man%20Health%20Worker.png" width="80" /><br/>

### 👨‍⚕️ Doctor

**The service provider**

- View personal schedule (sorted by time)
- See patient name per appointment
- Mark appointments as **COMPLETED**
- Mark appointments as **CANCELLED**
- Access scoped to own patients only
- Cannot create or modify time slots

</td>
<td align="center" width="33%">

<img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Technologist.png" width="80" /><br/>

### 🔧 Admin

**The system operator**

- Add, edit, and delete doctor profiles
- Create time slots for any doctor
- Delete slots (only if not yet booked)
- View all appointments across the clinic
- Full system oversight and control
- Highest privilege level

</td>
</tr>
</table>

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Gear.png" width="30" /> Features

### Functional Requirements

| ID | Feature | Description |
|----|---------|-------------|
| **FR1** | Patient Registration | Register with name, email, password — Bcrypt hashed, unique email enforced |
| **FR2** | Secure Login | JWT token issued on successful auth, required on all protected routes |
| **FR3** | Browse Doctors | Authenticated patients view all doctors with specializations |
| **FR4** | Book Appointments | Select doctor → date → slot → confirm. Slot locked instantly |
| **FR5** | Conflict Prevention | No two bookings for the same slot — enforced at DB level |
| **FR6** | Doctor Schedule View | Doctor sees their appointments sorted by date and time |
| **FR7** | Appointment Status | Doctor marks appointments COMPLETED or CANCELLED |
| **FR8** | Admin Slot Management | Admin creates/deletes time slots (delete blocked if booked) |
| **FR9** | Role-Based Access | Every API endpoint validates JWT role — no exceptions |

### Non-Functional Requirements

| Requirement | Standard |
|-------------|----------|
| ⚡ **Performance** | All API responses complete in **< 2 seconds** |
| 🔐 **Security** | JWT auth + Bcrypt hashing + Role Guards + Zod/Joi validation |
| 📱 **Responsiveness** | Full mobile, tablet, and desktop support via Tailwind CSS |
| 🏗️ **Architecture** | Strict layered separation (Routes → Controllers → Services → Repositories) |
| ✅ **Validation** | All inputs validated before reaching controllers. Malformed requests rejected |
| 🔒 **Data Integrity** | PostgreSQL constraints enforce uniqueness and enum values at DB level |

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Laptop.png" width="30" /> Tech Stack

<br/>

<table>
<tr>
  <td align="center"><img src="https://skillicons.dev/icons?i=react" width="48"/><br/><b>React.js</b><br/><sub>Frontend UI</sub></td>
  <td align="center"><img src="https://skillicons.dev/icons?i=tailwind" width="48"/><br/><b>Tailwind CSS</b><br/><sub>Styling</sub></td>
  <td align="center"><img src="https://skillicons.dev/icons?i=nodejs" width="48"/><br/><b>Node.js</b><br/><sub>Runtime</sub></td>
  <td align="center"><img src="https://skillicons.dev/icons?i=express" width="48"/><br/><b>Express.js</b><br/><sub>Web Framework</sub></td>
  <td align="center"><img src="https://skillicons.dev/icons?i=postgresql" width="48"/><br/><b>PostgreSQL</b><br/><sub>Database</sub></td>
  <td align="center"><img src="https://skillicons.dev/icons?i=git" width="48"/><br/><b>Git</b><br/><sub>Version Control</sub></td>
</tr>
</table>

<br/>

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React.js | Component-based SPA — all pages and user interactions |
| **Styling** | Tailwind CSS | Utility-first CSS — responsive design across all devices |
| **State Management** | React Context API | Global auth state — shares JWT token and user role app-wide |
| **Backend** | Node.js + Express | RESTful API — handles all business logic and routing |
| **Database** | PostgreSQL | Relational DB — enforces constraints, foreign keys, unique slots |
| **Authentication** | JSON Web Tokens (JWT) | Stateless auth — token issued at login, verified on every request |
| **Password Security** | Bcrypt | One-way hashing — passwords never stored in plain text |
| **Input Validation** | Zod / Joi | Schema-based validation — malformed requests rejected early |
| **Project Management** | Jira | Sprint tracking, ticket assignment, and progress visibility |
| **Version Control** | Git + GitHub | Feature branching, pull request workflow, code reviews |

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Building%20Construction.png" width="30" /> System Architecture

The backend follows a strict **Layered Architecture** with full separation of concerns. Each layer has one job and one job only.

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT (React SPA)                   │
│            React Context API · Tailwind CSS              │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP / REST
┌────────────────────────▼────────────────────────────────┐
│                   MIDDLEWARE LAYER                        │
│         verifyToken()  ·  roleGuard()  ·  validate()    │
├─────────────────────────────────────────────────────────┤
│                     ROUTES LAYER                          │
│    /auth  ·  /doctors  ·  /slots  ·  /appointments      │
├─────────────────────────────────────────────────────────┤
│                  CONTROLLERS LAYER                        │
│       Reads req.body → calls Service → sends res        │
├─────────────────────────────────────────────────────────┤
│                   SERVICES LAYER                          │
│      Business Logic · Enforces BR1–BR5 · Pure JS        │
├─────────────────────────────────────────────────────────┤
│                 REPOSITORIES LAYER                        │
│      All SQL lives here · No raw queries elsewhere       │
├─────────────────────────────────────────────────────────┤
│                   MODELS / SCHEMA                         │
│        TypeScript-style type definitions per table       │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                    PostgreSQL DATABASE                    │
│        Users · Doctors · TimeSlots · Appointments        │
└─────────────────────────────────────────────────────────┘
```

### SOLID Principles Applied

| Principle | How It's Applied |
|-----------|-----------------|
| **S** — Single Responsibility | Each layer has exactly one job. Controllers don't query the DB. Services don't touch HTTP objects |
| **O** — Open/Closed | Services can be extended without modifying existing controllers |
| **L** — Liskov Substitution | Repository interfaces allow swapping DB implementations |
| **I** — Interface Segregation | Patient, Doctor, Admin routes are fully separated |
| **D** — Dependency Inversion | Controllers depend on service interfaces, not implementations |

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Card%20Index%20Dividers.png" width="30" /> Database Design

### Entity Relationship Overview

```
Users (1) ──────────── (1) Doctors
  │                          │
  │ (patient_id)             │ (doctor_id)
  │                          │
  └──── (N) Appointments ────┘
               │ (slot_id)
               │
           TimeSlots
```

### Tables

<details>
<summary><b>👤 Users</b> — All system users (patients, doctors, admins)</summary>

```sql
CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(150) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role          ENUM('patient', 'doctor', 'admin') NOT NULL,
  created_at    TIMESTAMP DEFAULT NOW()
);
```
</details>

<details>
<summary><b>👨‍⚕️ Doctors</b> — Doctor profile linked to a user account</summary>

```sql
CREATE TABLE doctors (
  id               SERIAL PRIMARY KEY,
  user_id          INTEGER REFERENCES users(id) ON DELETE CASCADE,
  specialization   VARCHAR(100) NOT NULL,
  bio              TEXT,
  created_at       TIMESTAMP DEFAULT NOW()
);
```
</details>

<details>
<summary><b>🗓️ TimeSlots</b> — Available slots created by Admin</summary>

```sql
CREATE TABLE time_slots (
  id          SERIAL PRIMARY KEY,
  doctor_id   INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  date        DATE NOT NULL,
  start_time  TIME NOT NULL,
  end_time    TIME NOT NULL,
  is_booked   BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMP DEFAULT NOW()
);
```
</details>

<details>
<summary><b>📅 Appointments</b> — One booking per slot (enforced by UNIQUE constraint)</summary>

```sql
CREATE TABLE appointments (
  id          SERIAL PRIMARY KEY,
  patient_id  INTEGER REFERENCES users(id) ON DELETE CASCADE,
  slot_id     INTEGER REFERENCES time_slots(id) UNIQUE, -- BR1: no double booking
  status      ENUM('scheduled', 'completed', 'cancelled') DEFAULT 'scheduled',
  created_at  TIMESTAMP DEFAULT NOW()
);
```
</details>

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Scroll.png" width="30" /> API Reference

### Authentication

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/auth/register` | Public | Register new patient account |
| `POST` | `/auth/login` | Public | Authenticate user, receive JWT token |

### Doctors

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/doctors` | Patient | List all doctors with profiles |
| `POST` | `/doctors` | Admin | Add a new doctor to the system |
| `PUT` | `/doctors/:id` | Admin | Update doctor profile |
| `DELETE` | `/doctors/:id` | Admin | Remove a doctor |

### Time Slots

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/slots?doctorId=&date=` | Patient | Get available slots for a doctor on a date |
| `POST` | `/slots` | Admin | Create a time slot for a doctor |
| `DELETE` | `/slots/:id` | Admin | Delete slot — **blocked if already booked** (BR5) |

### Appointments

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/appointments` | Patient | Book a slot — locks it immediately |
| `GET` | `/appointments` | All | List appointments — filtered automatically by role |
| `PATCH` | `/appointments/:id/status` | Doctor | Update status: COMPLETED or CANCELLED |

> **Note:** All protected routes require `Authorization: Bearer <token>` header. The role guard middleware rejects mismatched roles with `403 Forbidden`.

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Symbols/Shield.png" width="30" /> Business Rules

These constraints are enforced at **both the service layer and database level** — not just the UI.

| Rule | Description | Enforcement |
|------|-------------|-------------|
| **BR1** | A time slot can only be booked **once** — second attempt is rejected | `UNIQUE` constraint on `slot_id` in appointments table |
| **BR2** | Appointments can only be booked for **future dates** — past dates rejected | Service layer date validation |
| **BR3** | Status is a **one-way flow**: `SCHEDULED → COMPLETED / CANCELLED`. Cannot reverse | Service layer state machine |
| **BR4** | Only the **assigned doctor** may update an appointment's status | JWT claim checked against appointment's doctor_id |
| **BR5** | Admins can only delete **unbooked** slots — booked slots are protected | Service layer checks `is_booked` before delete |

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/File%20Folder.png" width="30" /> Project Structure

```
smart-clinic-system/
│
├── 📁 client/                          # React Frontend
│   ├── 📁 src/
│   │   ├── 📁 components/              # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── DoctorCard.jsx
│   │   │   ├── SlotPicker.jsx
│   │   │   ├── AppointmentCard.jsx
│   │   │   └── RoleGuard.jsx           # Protects routes by role
│   │   ├── 📁 pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── 📁 patient/
│   │   │   │   ├── DoctorsList.jsx
│   │   │   │   ├── DoctorDetail.jsx
│   │   │   │   └── MyAppointments.jsx
│   │   │   ├── 📁 doctor/
│   │   │   │   └── Schedule.jsx
│   │   │   └── 📁 admin/
│   │   │       ├── Overview.jsx
│   │   │       ├── ManageDoctors.jsx
│   │   │       ├── ManageSlots.jsx
│   │   │       └── AllAppointments.jsx
│   │   ├── 📁 context/
│   │   │   └── AuthContext.jsx         # Global JWT + role state
│   │   ├── 📁 hooks/
│   │   │   └── useAuth.js
│   │   └── 📁 api/
│   │       └── axios.js                # Axios instance with auth headers
│
├── 📁 server/                          # Node.js + Express Backend
│   ├── 📁 routes/
│   │   ├── auth.routes.js
│   │   ├── doctors.routes.js
│   │   ├── slots.routes.js
│   │   └── appointments.routes.js
│   ├── 📁 controllers/
│   │   ├── auth.controller.js
│   │   ├── doctors.controller.js
│   │   ├── slots.controller.js
│   │   └── appointments.controller.js
│   ├── 📁 services/                    # Business logic + BR1–BR5
│   │   ├── auth.service.js
│   │   ├── doctors.service.js
│   │   ├── slots.service.js
│   │   └── appointments.service.js
│   ├── 📁 repositories/                # All SQL queries
│   │   ├── users.repository.js
│   │   ├── doctors.repository.js
│   │   ├── slots.repository.js
│   │   └── appointments.repository.js
│   ├── 📁 middleware/
│   │   ├── verifyToken.js              # JWT validation
│   │   ├── roleGuard.js                # Role-based route protection
│   │   └── validateBody.js             # Zod/Joi schema validation
│   ├── 📁 models/
│   │   └── schema.sql                  # Full PostgreSQL schema
│   └── app.js                          # Express app entry point
│
├── 📁 docs/                            # Project documentation
│   ├── use-case-diagram.png
│   ├── activity-diagram.png
│   ├── dfd-level0.png
│   ├── erd-diagram.png
│   └── api-spec.md
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Rocket.png" width="30" /> Getting Started

### Prerequisites

Make sure you have the following installed:

```bash
node  >= 18.0.0
npm   >= 9.0.0
psql  >= 14.0     # PostgreSQL
git   >= 2.40
```

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/smart-clinic-system.git
cd smart-clinic-system
```

### 2. Set Up the Database

```bash
# Create the database
createdb smart_clinic_db

# Run the schema migration
psql -d smart_clinic_db -f server/models/schema.sql
```

### 3. Configure Environment Variables

```bash
# Copy the example env file
cp .env.example .env
```

Then fill in your `.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smart_clinic_db
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d

# Bcrypt
BCRYPT_SALT_ROUNDS=12
```

### 4. Install Dependencies & Run

```bash
# Install backend dependencies
cd server && npm install

# Install frontend dependencies
cd ../client && npm install

# Run backend (from /server)
npm run dev

# Run frontend (from /client)
npm start
```

The app will be available at:
- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:5000`

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Spiral%20Calendar.png" width="30" /> Development Sprints

The project is delivered across **7 Agile sprints** tracked on Jira.

| Sprint | Focus | Status |
|--------|-------|--------|
| **Sprint 1** | UI Core — folder structure, Tailwind setup, design system, routing | 🔜 Planned |
| **Sprint 2** | Auth Pages — Login, Register, JWT Context, Protected Routes, RoleGuard | 🔜 Planned |
| **Sprint 3** | Patient Experience — Doctor list, Doctor detail, Booking modal, Slot picker | 🔜 Planned |
| **Sprint 4** | Dashboards — My Appointments, Doctor Dashboard, Admin Panel (mock data) | 🔜 Planned |
| **Sprint 5** | Backend Infrastructure — Express setup, DB schema, Auth API, JWT middleware | 🔜 Planned |
| **Sprint 6** | Doctors & Slots API — Full CRUD, business rules BR1–BR5 in services | 🔜 Planned |
| **Sprint 7** | Booking + Integration — Appointments API, frontend-backend integration, E2E tests | 🔜 Planned |

> 📋 **Jira Board:** [smartclinicsystem.atlassian.net](https://smartclinicsystem.atlassian.net/jira/software/projects/SCS/boards/1)

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/People%20Hugging.png" width="30" /> Team

<table>
<tr>
<td align="center">
  <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Superhero.png" width="60"/><br/>
  <b>Group Lead</b><br/>
  <sub>Full-Stack Lead + PM</sub><br/>
  <sub>Architecture · Auth · DB Schema · Code Reviews · Git</sub>
</td>
<td align="center">
  <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Artist%20Palette.png" width="60"/><br/>
  <b>Member A</b><br/>
  <sub>Frontend Developer</sub><br/>
  <sub>React Pages · Tailwind · Forms · API Integration</sub>
</td>
<td align="center">
  <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Gear.png" width="60"/><br/>
  <b>Member B</b><br/>
  <sub>Backend Developer</sub><br/>
  <sub>Express · Controllers · Services · Repositories</sub>
</td>
<td align="center">
  <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Magnifying%20Glass%20Tilted%20Left.png" width="60"/><br/>
  <b>Member C</b><br/>
  <sub>UI/UX + Tester</sub><br/>
  <sub>Figma Wireframes · Design System · E2E Testing</sub>
</td>
<td align="center">
  <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Card%20File%20Box.png" width="60"/><br/>
  <b>Member D</b><br/>
  <sub>Database + Docs</sub><br/>
  <sub>ERD · SQL Migrations · Data Dictionary · Docs</sub>
</td>
</tr>
</table>

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Classical%20Building.png" width="30" /> Academic Context

<table>
<tr>
<td width="50%">

**Project Type:** University Capstone — Software Engineering

**Course Coverage:**
- ✅ Requirements Analysis (FR + NFR)
- ✅ Use Case Diagrams & Activity Diagrams
- ✅ Data Flow Diagrams (DFD Level 0)
- ✅ Entity Relationship Diagram (ERD)
- ✅ System Architecture Design
- ✅ Agile Project Management (Scrum)
- ✅ Full-Stack Implementation
- ✅ Security & Authentication
- ✅ Testing & Quality Assurance

</td>
<td width="50%">

**Software Engineering Principles Demonstrated:**
- 🏗️ Layered Architecture Pattern
- 🧱 SOLID Principles
- 🔄 Repository Pattern
- 🛡️ Middleware-based Security
- 📋 Agile / Scrum Methodology
- 🔀 Git Feature Branch Workflow
- 📐 API-First Design
- 🧪 Test-Driven Development (Sprint 7)

</td>
</tr>
</table>

### System Diagrams

All design artifacts are documented in the `/docs` folder:

| Diagram | Description |
|---------|-------------|
| 📊 **Use Case Diagram** | All 19 use cases across Patient, Doctor, Admin, and System actors |
| 🔄 **Activity Diagram** | Step-by-step booking flow from login to confirmation |
| 📐 **DFD Level 0** | Context diagram — data flows between system and external entities |
| 🗺️ **Flowcharts** | Registration, login, booking, and status update processes |
| 🗄️ **ERD** | 4 tables with cardinality, foreign keys, and constraints |
| 🏗️ **Architecture Diagram** | Full layered architecture with component responsibilities |

<br/>

---

## <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Memo.png" width="30" /> Git Workflow

```
main          ← Protected. Lead only. Final stable releases.
  └── develop ← Integration branch. All features merge here first.
        ├── feature/auth-login
        ├── feature/doctor-list
        ├── feature/booking-modal
        └── feature/admin-slots
```

**Pull Request Rules:**
1. Every feature lives on its own branch: `feature/ticket-name`
2. Open a PR into `develop` when done
3. Lead reviews and approves before merge
4. `develop` → `main` only at sprint end after full testing

<br/>

---

<div align="center">

<img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Beating%20Heart.png" width="40" />

**Built with care as a university project — but engineered like a production system.**

*Smart Clinic System · 2026 · Cairo, Egypt*

<br/>

[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Tailwind](https://img.shields.io/badge/Tailwind-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Jira](https://img.shields.io/badge/Jira-0052CC?style=flat-square&logo=jira&logoColor=white)](https://smartclinicsystem.atlassian.net)

</div>

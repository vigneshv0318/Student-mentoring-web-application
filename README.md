# Student Mentoring Web Application

[![Angular](https://img.shields.io/badge/Frontend-Angular%2017-dd0031?logo=angular&logoColor=white)](student_mentoring_frontend/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=node.js&logoColor=white)](student_mentoring_backend/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791?logo=postgresql&logoColor=white)](student_mentoring_backend/config/database.js)
[![License](https://img.shields.io/badge/License-MIT-blue)](student_mentoring_backend/package.json)

## Overview
This project is a full-stack **Student Mentoring Management System** for academic departments to manage mentor-student workflows, track academic performance, and improve intervention quality through analytics and role-based access.

The application includes:
- An Angular frontend for staff, HOD, and student interactions.
- A Node.js + Express REST API backend.
- PostgreSQL for persistent data.

## Problem Statement
Mentoring activities in many departments are handled with spreadsheets, fragmented records, and manual follow-ups. This leads to:
- Inconsistent student records.
- Limited visibility into CGPA and arrears trends.
- Weak role separation between staff and admin-level users.
- Delayed feedback and intervention for at-risk students.

This system solves that by providing a centralized, secure, and analytics-driven mentoring platform.

## Core Features
### Authentication and Access Control
- Staff registration and login with hashed passwords and JWT.
- Student portal login using register number (read-only profile view).
- Token-based route protection for secured pages.
- Role-based permissions:
  - **HOD**: full system-level visibility.
  - **Staff**: access limited to assigned students.

### Student Management
- Add student records with academic and personal details.
- Update student profile, CGPA, arrears, feedback, and supporting fields.
- Delete student records (authorization enforced).
- View all assigned students in tabular format.
- Upload and attach:
  - Course completion certificate.
  - Extracurricular certificate.

### Performance and Reporting
- Dashboard statistics:
  - Student counts.
  - Average CGPA.
  - Students with arrears.
  - Year distribution (HOD perspective).
- Analytics API:
  - CGPA category distribution.
  - Arrears category distribution.
- Report view with categories such as excellent/good/needs-improvement.

### UI and Experience
- Angular Material based responsive interface.
- Public home page with department context and portal entry points.
- Dedicated portals for:
  - Staff login/register.
  - Student access.
- Protected main layout for dashboard, student list, add/edit, reports, and profile.

### Security and Reliability
- `helmet` for secure HTTP headers.
- CORS configuration with frontend origin.
- Rate limiting on API requests.
- Input validation via `express-validator`.
- JWT verification middleware checks user existence on each protected call.

## Tech Stack
### Frontend
- Angular 17 (standalone components + router)
- Angular Material
- TypeScript
- RxJS
- SCSS

### Backend
- Node.js
- Express.js
- PostgreSQL (`pg`)
- JWT (`jsonwebtoken`)
- Password hashing (`bcrypt`, `bcryptjs`)
- File uploads (`multer`)
- Security middleware (`helmet`, `cors`, `express-rate-limit`)

### Tooling
- npm
- Nodemon
- Jest (backend test dependency)

## Project Structure
```text
Student-mentoring-web-application-main/
|-- student_mentoring_frontend/      # Angular app
|   |-- src/app/core/                # services, guards, interceptors
|   |-- src/app/features/            # auth, dashboard, students, reports
|   `-- src/styles.scss
|-- student_mentoring_backend/       # Express API
|   |-- config/database.js
|   |-- middleware/auth.js
|   |-- routes/
|   |-- uploads/
|   |-- .env
|   `-- server.js
`-- README.md
```

## API Highlights
Base URL: `http://localhost:5000`

### Authentication
- `POST /api/auth/staff-register`
- `POST /api/auth/staff-login`
- `POST /api/auth/student-login`
- `GET /api/auth/profile`
- `GET /api/auth/verify`

### Students
- `GET /api/students/my-students`
- `GET /api/students/:id`
- `POST /api/students`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`
- `POST /api/upload/:type` (file upload endpoint)

### Dashboard
- `GET /api/dashboard/stats`
- `GET /api/dashboard/analytics`

### Health
- `GET /api/health`

## Prerequisites
- Node.js `>=18` (current machine uses Node 20 and is compatible)
- npm
- PostgreSQL running locally

## Environment Variables (Backend)
Create or verify `student_mentoring_backend/.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=student_mentoring2
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=24h

PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:4200
BCRYPT_ROUNDS=12
```

## How To Run The Project
Use two terminals.

### 1) Start Backend
```powershell
cd d:\Student-mentoring-web-application-main\student_mentoring_backend
npm install
node checkEnv.js
npm run dev
```

If you do not want hot-reload:
```powershell
npm start
```

### 2) Start Frontend
```powershell
cd d:\Student-mentoring-web-application-main\student_mentoring_frontend
npm install
npm start
```

### 3) Open in Browser
- Frontend: `http://localhost:4200`
- Backend health: `http://localhost:5000/api/health`

## Notes
- Frontend proxy config exists at `student_mentoring_frontend/proxy.conf.json` for `/api` and `/uploads`.
- Some service calls currently use absolute backend URLs (`http://localhost:5000/...`), so frontend and backend should run on these default ports.
- Ensure your PostgreSQL database contains required tables (`staff`, `students`) before testing auth and student operations.

## Suggested Database Tables
From current backend usage, these tables are expected:
- `staff`
- `students`

Columns referenced include identifiers, role flags, academic metrics, feedback fields, and certificate path fields.

## Scripts Reference
### Frontend (`student_mentoring_frontend/package.json`)
- `npm start` -> start Angular dev server
- `npm run build` -> production build
- `npm run watch` -> development watch build
- `npm test` -> run Angular tests
- `npm run lint` -> lint frontend

### Backend (`student_mentoring_backend/package.json`)
- `npm start` -> start API server
- `npm run dev` -> start with nodemon
- `npm test` -> run backend tests

## Future Improvements
- Add SQL migrations and seed scripts.
- Add `.env.example` files for frontend/backend.
- Normalize auth endpoint naming (currently supports multiple patterns).
- Add CI pipeline for lint, test, and build.
- Improve API documentation with OpenAPI/Swagger.

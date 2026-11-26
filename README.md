# JobHuntly

JobHuntly is a full-stack job board application built with **React**, **Node.js**, and **Express.js**. It allows job seekers to browse, search, and apply for jobs, track their application status in a candidate portal, and manage applications through an admin dashboard.

## Project Structure

This repository is organized into separate `frontend` and `backend` directories:

- **`frontend/`**: React 19 application built with Vite, Tailwind CSS, and plain JavaScript (`.js` / `.jsx`).
- **`backend/`**: Node.js + Express REST API server handling jobs and job applications (stored in `backend/data/applications.json`).

## Features

### Frontend
- **Home Page (`/`)**: Hero search bar, job category filters, featured jobs table, and platform stats fetched from the backend.
- **Find Jobs (`/find-jobs`)**: Search and filter jobs by title, company, location, description, or category.
- **Job Details (`/jobs/:id`)**: Detailed view of each job posting including salary, location, job type, responsibilities, and requirements.
- **Apply Page (`/jobs/:id/apply`)**: Application form with validation that submits candidate details to the Express backend.
- **Candidate Portal (`/portal`)**: Allows applicants to look up their submitted applications and current status using their email address.
- **Admin Portal (`/admin`)**: Password-protected dashboard (default password: `admin123`) to filter applications and update their status (`New`, `Reviewed`, `Shortlisted`, `Rejected`).

### Backend
- **Express REST API (`backend/index.js`)**:
  - `GET /` — API health check
  - `GET /api/jobs` — Get all jobs (supports optional `?q=` search query)
  - `GET /api/jobs/:id` — Get a single job by ID
  - `GET /api/applications` — Get all applications (supports optional `?email=` filter)
  - `POST /api/applications` — Submit a new job application
  - `PATCH /api/applications/:id` — Update an application's status
- **Data Storage**: Job listings in `backend/data/jobs.js` and persisted applications in `backend/data/applications.json` using Node's `fs` module.
- **Middleware**: Configured with `cors` and `express.json()`, plus `dotenv` for environment variables (such as `PORT`).

## Technologies Used

### Frontend
- **Library:** React 19
- **Language:** JavaScript (JSX), HTML5, CSS3
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (v4)
- **Routing:** React Router DOM (v7)
- **Icons:** React Icons

### Backend
- **Runtime & Framework:** Node.js with Express
- **Middleware:** CORS, `express.json()`
- **Configuration:** dotenv

### Code Quality & Tooling
- **Linting & Formatting:** ESLint & Prettier
- **Git Hooks:** Husky & lint-staged
- **Commit Conventions:** Commitlint (Conventional Commits)

## Setup and Running the Project

### Prerequisites
- Node.js (Latest LTS version recommended)
- npm

### 1. Install Dependencies
From the project root:
```bash
npm --prefix backend install
npm --prefix frontend install
```

### 2. Run Backend and Frontend Separately
**Backend (`http://localhost:5000`):**
```bash
npm --prefix backend run dev
```

**Frontend (`http://localhost:5173`):**
```bash
npm --prefix frontend run dev
```

### 3. Run Both Together (Single Command)
From the project root in PowerShell:
```powershell
npx concurrently -n backend,frontend "npm --prefix backend run dev" "npm --prefix frontend run dev"
```
Or without extra packages in PowerShell:
```powershell
Start-Job { npm --prefix backend run dev }; npm --prefix frontend run dev
```

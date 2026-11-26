# MyJob_careerHunt

MyJob_careerHunt is a modern job board application designed to connect job seekers with employers. It provides an intuitive interface for users to browse, search, and apply for jobs, as well as an admin portal for managing the platform.

## Project Structure

This repository is organized into a monorepo structure containing separate `frontend` and `backend` directories.

- **`frontend/`**: Contains the React 19 application built with Vite and Tailwind CSS.
- **`backend/`**: Contains the Node.js Express server to handle API requests and backend logic.

## Features

### Frontend
- **Home Page**: Features a hero section with search functionality, job categories, featured jobs, and platform statistics.
- **Job Search**: Robust search functionality allowing users to filter jobs by keywords and categories.
- **Job Details**: Detailed view of job postings including requirements, description, and company info.
- **Application Process**: Streamlined flow to apply for jobs directly through the platform.
- **User Portal**: A dedicated area (`/portal`) for users to track their applications.
- **Admin Portal**: A secured area (`/admin`) for platform management.
- **SEO & Social Sharing**: Configured Open Graph meta tags for rich link previews.

### Backend
- **Express Server Architecture**: A scalable foundation initialized with Node.js and Express.
- **API Foundation**: Configured with core middleware including CORS for cross-origin requests and JSON parsing.
- **Environment Management**: Integrated `dotenv` for secure environment variable handling (e.g., server port).
- **Extensibility**: Ready to be integrated with a database and expanded with authentication and job-related endpoints.

## Technologies Used

### Frontend
- **Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (v4)
- **Routing:** React Router DOM (v7)
- **Language:** TypeScript
- **Icons & Scrolling:** React Icons, Lenis

### Backend
- **Framework:** Node.js with Express
- **Middleware:** CORS
- **Configuration:** dotenv

### Code Quality & Tooling
- **Linting & Formatting:** ESLint & Prettier
- **Git Hooks:** Husky & lint-staged
- **Commit Conventions:** Commitlint (Conventional Commits)

## Setup and Installation

### Prerequisites
- Node.js (Latest LTS version recommended)
- npm or pnpm

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the application at `http://localhost:5173`

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Express server:
   ```bash
   npm start
   ```
   *(For development with auto-restart, you can run `npm run dev`)*
4. The backend server will be running at `http://localhost:5000`

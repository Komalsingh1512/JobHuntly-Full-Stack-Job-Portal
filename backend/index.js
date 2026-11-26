const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const jobs = require('./data/jobs');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const BUNDLED_APPLICATIONS_FILE = path.join(
  __dirname,
  'data',
  'applications.json'
);
const APPLICATIONS_FILE = process.env.VERCEL
  ? path.join('/tmp', 'applications.json')
  : BUNDLED_APPLICATIONS_FILE;
const VALID_STATUSES = ['New', 'Reviewed', 'Shortlisted', 'Rejected'];

// Helper to read applications from JSON file
function readApplications() {
  if (fs.existsSync(APPLICATIONS_FILE)) {
    const raw = fs.readFileSync(APPLICATIONS_FILE, 'utf-8');
    return JSON.parse(raw || '[]');
  }
  if (fs.existsSync(BUNDLED_APPLICATIONS_FILE)) {
    const raw = fs.readFileSync(BUNDLED_APPLICATIONS_FILE, 'utf-8');
    return JSON.parse(raw || '[]');
  }
  return [];
}

// Helper to write applications to JSON file
function writeApplications(applications) {
  fs.writeFileSync(
    APPLICATIONS_FILE,
    JSON.stringify(applications, null, 2),
    'utf-8'
  );
}

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to JobHuntly Backend API' });
});

// Get all jobs (supports optional ?q= search query)
app.get('/api/jobs', (req, res) => {
  const search = (req.query.q || '').toString().trim().toLowerCase();

  if (!search) {
    return res.json(jobs);
  }

  const filtered = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.description.toLowerCase().includes(search) ||
      job.location.toLowerCase().includes(search) ||
      job.category.some((cat) => cat.toLowerCase().includes(search))
  );

  return res.json(filtered);
});

// Get a single job by ID
app.get('/api/jobs/:id', (req, res) => {
  const jobId = Number(req.params.id);
  const job = jobs.find((item) => item.id === jobId);

  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  return res.json(job);
});

// Get all applications (supports optional ?email= filter for Candidate Portal)
app.get('/api/applications', (req, res) => {
  const applications = readApplications();
  const email = (req.query.email || '').toString().trim().toLowerCase();

  if (email) {
    const matched = applications.filter(
      (item) => item.email.toLowerCase() === email
    );
    return res.json(matched);
  }

  return res.json(applications);
});

// Submit a new job application
app.post('/api/applications', (req, res) => {
  const { jobId, jobTitle, company, name, email, phone, resumeLink, coverLetter } =
    req.body;

  if (!jobId || !jobTitle || !company || !name || !email || !phone || !coverLetter) {
    return res
      .status(400)
      .json({ error: 'Please fill in all required application fields.' });
  }

  const applications = readApplications();
  const newApplication = {
    id: crypto.randomUUID(),
    jobId: Number(jobId),
    jobTitle,
    company,
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    resumeLink: (resumeLink || '').trim(),
    coverLetter: coverLetter.trim(),
    status: 'New',
    appliedAt: new Date().toISOString(),
  };

  applications.push(newApplication);
  writeApplications(applications);

  return res.status(201).json(newApplication);
});

// Update application status (used by Admin Portal)
app.patch('/api/applications/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid application status' });
  }

  const applications = readApplications();
  const index = applications.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Application not found' });
  }

  applications[index].status = status;
  writeApplications(applications);

  return res.json(applications[index]);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

import { attachJobLogo } from "@/data/jobs";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Fetch all jobs (optional search query)
export async function fetchJobs(query = "") {
  const url = query
    ? `${API_BASE_URL}/jobs?q=${encodeURIComponent(query)}`
    : `${API_BASE_URL}/jobs`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to load jobs");
  }
  const data = await response.json();
  return data.map(attachJobLogo);
}

// Fetch a single job by ID
export async function fetchJobById(id) {
  const response = await fetch(`${API_BASE_URL}/jobs/${id}`);
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error("Failed to load job details");
  }
  const job = await response.json();
  return attachJobLogo(job);
}

// Fetch all applications (for Admin Portal)
export async function fetchApplications() {
  const response = await fetch(`${API_BASE_URL}/applications`);
  if (!response.ok) {
    throw new Error("Failed to load applications");
  }
  return response.json();
}

// Fetch applications for a candidate email (for Candidate Portal)
export async function fetchApplicationsByEmail(email) {
  const response = await fetch(
    `${API_BASE_URL}/applications?email=${encodeURIComponent(email)}`,
  );
  if (!response.ok) {
    throw new Error("Failed to look up applications");
  }
  return response.json();
}

// Submit a new job application
export async function submitApplication(applicationData) {
  const response = await fetch(`${API_BASE_URL}/applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(applicationData),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to submit application");
  }

  return response.json();
}

// Update application status (for Admin Portal)
export async function updateApplicationStatus(id, status) {
  const response = await fetch(`${API_BASE_URL}/applications/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to update status");
  }

  return response.json();
}

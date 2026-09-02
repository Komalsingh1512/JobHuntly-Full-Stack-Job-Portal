export type ApplicationStatus = 'New' | 'Reviewed' | 'Shortlisted' | 'Rejected';

export interface Application {
  id: string;
  jobId: number;
  jobTitle: string;
  company: string;
  name: string;
  email: string;
  phone: string;
  resumeLink: string;
  coverLetter: string;
  status: ApplicationStatus;
  appliedAt: string;
}

const STORAGE_KEY = 'jobhuntly_applications';

export function getApplications(): Application[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  return JSON.parse(data) as Application[];
}

export function saveApplication(
  app: Omit<Application, 'id' | 'status' | 'appliedAt'>
): Application {
  const applications = getApplications();
  const newApp: Application = {
    ...app,
    id: crypto.randomUUID(),
    status: 'New',
    appliedAt: new Date().toISOString(),
  };
  applications.push(newApp);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  return newApp;
}

export function updateApplicationStatus(
  id: string,
  status: ApplicationStatus
): void {
  const applications = getApplications();
  const index = applications.findIndex((app) => app.id === id);
  if (index !== -1) {
    applications[index].status = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  }
}

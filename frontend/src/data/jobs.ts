import { jobPosts, latestJobLists } from './index';

export interface Job {
  id: number;
  title: string;
  company: string;
  description: string;
  salary: number;
  location: string;
  roles: string[];
  logo: string;
  type: string;
  application: number;
  date: string;
  category: string[];
}

const featuredJobs: Job[] = jobPosts.map((job) => ({
  id: job.id,
  title: job.title,
  company: job.company,
  description: job.description,
  salary: job.salary,
  location: 'Remote',
  roles: job.role,
  logo: job.logo,
  type: job.role.includes('Full-Time') ? 'Full-Time' : 'Part-Time',
  application: job.application,
  date: job.date,
  category: ['Design', 'Technology'],
}));

const latestJobs: Job[] = latestJobLists.map((job) => ({
  id: job.id + 100,
  title: job.title,
  company: job.companyName,
  description: `Join ${job.companyName} as a ${job.title}. We are looking for talented individuals to join our team in ${job.location}.`,
  salary: Math.floor(Math.random() * 150) + 100,
  location: job.location,
  roles: job.jobFields.map((f) => f.name),
  logo: job.logo,
  type: job.JobType,
  application: Math.floor(Math.random() * 50) + 5,
  date: `${Math.floor(Math.random() * 20) + 1} days ago`,
  category: job.jobFields.map((f) => f.name),
}));

export const allJobs: Job[] = [...featuredJobs, ...latestJobs];

export function getJobById(id: number): Job | undefined {
  return allJobs.find((job) => job.id === id);
}

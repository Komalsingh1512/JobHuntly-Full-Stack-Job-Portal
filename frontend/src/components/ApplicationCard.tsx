import { useState } from 'react';
import { RiArrowDownSLine } from 'react-icons/ri';
import type { Application, ApplicationStatus } from '@/lib/storage';
import { updateApplicationStatus } from '@/lib/storage';

const statusColors: Record<ApplicationStatus, string> = {
  New: 'bg-blue-100 text-blue-700',
  Reviewed: 'bg-yellow-100 text-yellow-700',
  Shortlisted: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

interface ApplicationCardProps {
  application: Application;
  onStatusChange: () => void;
}

const ApplicationCard = ({
  application,
  onStatusChange,
}: ApplicationCardProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleStatusChange = (status: ApplicationStatus) => {
    updateApplicationStatus(application.id, status);
    onStatusChange();
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white transition hover:shadow-md">
      {/* Summary Row */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-4 p-4 text-left"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-textDarkColor">
              {application.name}
            </h3>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[application.status]}`}
            >
              {application.status}
            </span>
          </div>
          <p className="mt-1 text-sm text-textGrayColor">
            Applied for <strong>{application.jobTitle}</strong> at{' '}
            {application.company}
          </p>
        </div>
        <div className="hidden text-right text-sm text-textGrayColor sm:block">
          {new Date(application.appliedAt).toLocaleDateString()}
        </div>
        <RiArrowDownSLine
          className={`shrink-0 text-xl text-textGrayColor transition ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Expanded Details */}
      {expanded && (
        <div className="border-t border-gray-100 p-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-textGrayColor">Email</p>
              <a
                href={`mailto:${application.email}`}
                className="text-sm text-primaryColor hover:underline"
              >
                {application.email}
              </a>
            </div>
            <div>
              <p className="text-xs font-medium text-textGrayColor">Phone</p>
              <a
                href={`tel:${application.phone}`}
                className="text-sm text-primaryColor hover:underline"
              >
                {application.phone}
              </a>
            </div>
            {application.resumeLink && (
              <div>
                <p className="text-xs font-medium text-textGrayColor">Resume</p>
                <a
                  href={application.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primaryColor hover:underline"
                >
                  View Resume
                </a>
              </div>
            )}
            <div>
              <p className="text-xs font-medium text-textGrayColor">
                Applied On
              </p>
              <p className="text-sm text-textDarkColor">
                {new Date(application.appliedAt).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="mb-1 text-xs font-medium text-textGrayColor">
              Cover Letter
            </p>
            <p className="rounded-lg bg-gray-50 p-3 text-sm leading-6 text-gray-700">
              {application.coverLetter}
            </p>
          </div>

          {/* Status Actions */}
          <div className="mt-4 flex flex-wrap gap-2">
            {(['New', 'Reviewed', 'Shortlisted', 'Rejected'] as const).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => handleStatusChange(status)}
                  disabled={application.status === status}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                    application.status === status
                      ? 'cursor-not-allowed opacity-50 ' + statusColors[status]
                      : 'border border-gray-200 text-textGrayColor hover:border-primaryColor hover:text-primaryColor'
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationCard;

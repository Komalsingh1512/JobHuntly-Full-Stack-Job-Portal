import { useState } from "react";
import { Link } from "react-router-dom";
import { fetchApplicationsByEmail } from "@/lib/api";

const statusColors = {
  New: "bg-blue-100 text-blue-700 border-blue-200",
  Reviewed: "bg-yellow-100 text-yellow-700 border-yellow-200",
  Shortlisted: "bg-green-100 text-green-700 border-green-200",
  Rejected: "bg-red-100 text-red-700 border-red-200",
};

const statusMessages = {
  New: "Your application has been received and is awaiting review.",
  Reviewed: "Your application has been reviewed by the hiring team.",
  Shortlisted: "Congratulations! You have been shortlisted for the next round.",
  Rejected:
    "Unfortunately, your application was not selected for this position.",
};

const Portal = () => {
  const [email, setEmail] = useState("");
  const [applications, setApplications] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      setLoading(true);
      setError("");
      const matched = await fetchApplicationsByEmail(email.trim());
      setApplications(matched);
      setSearched(true);
    } catch {
      setError("Could not fetch applications. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  if (!searched) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[#F8F8FD]">
        <div className="mx-4 w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primaryColor/10">
              <svg
                className="h-7 w-7 text-primaryColor"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h1 className="font-clashDisplay text-2xl font-semibold text-textDarkColor">
              Candidate Portal
            </h1>
            <p className="mt-1 text-sm text-textGrayColor">
              Enter your email to check your application status
            </p>
          </div>
          {error && (
            <p className="mb-3 text-center text-sm text-red-500">{error}</p>
          )}
          <form onSubmit={handleLookup} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-textDarkColor transition outline-none focus:border-primaryColor"
            />
            <button
              type="submit"
              disabled={loading}
              className="primary-btn w-full disabled:opacity-60"
            >
              {loading ? "Checking..." : "Check Status"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[70vh] bg-[#F8F8FD] py-10">
      <div className="container max-w-3xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-clashDisplay text-3xl font-semibold text-textDarkColor">
              Your Applications
            </h1>
            <p className="mt-1 text-textGrayColor">{email}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSearched(false);
              setApplications(null);
              setEmail("");
            }}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-textDarkColor transition hover:bg-gray-50"
          >
            Check another email
          </button>
        </div>

        {/* Results */}
        {!applications || applications.length === 0 ? (
          <div className="rounded-xl bg-white py-20 text-center shadow-sm">
            <p className="mb-2 text-lg text-textGrayColor">
              No applications found for this email.
            </p>
            <p className="mb-6 text-sm text-textGrayColor">
              Make sure you&apos;re using the same email you applied with.
            </p>
            <Link to="/find-jobs" className="primary-btn inline-block">
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {[...applications]
              .sort(
                (a, b) =>
                  new Date(b.appliedAt).getTime() -
                  new Date(a.appliedAt).getTime(),
              )
              .map((app) => (
                <div
                  key={app.id}
                  className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  {/* Job info + status badge */}
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Link
                        to={`/jobs/${app.jobId}`}
                        className="font-clashDisplay text-xl font-semibold text-textDarkColor transition hover:text-primaryColor"
                      >
                        {app.jobTitle}
                      </Link>
                      <p className="mt-1 text-sm text-textGrayColor">
                        {app.company}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-3 py-1 text-sm font-semibold ${statusColors[app.status]}`}
                    >
                      {app.status}
                    </span>
                  </div>

                  {/* Status message */}
                  <div
                    className={`mb-4 rounded-lg border p-3 ${
                      app.status === "Shortlisted"
                        ? "border-green-200 bg-green-50"
                        : app.status === "Rejected"
                          ? "border-red-200 bg-red-50"
                          : app.status === "Reviewed"
                            ? "border-yellow-200 bg-yellow-50"
                            : "border-blue-200 bg-blue-50"
                    }`}
                  >
                    <p className="text-sm">{statusMessages[app.status]}</p>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 text-xs text-textGrayColor">
                    <span>
                      Applied on{" "}
                      {new Date(app.appliedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Portal;

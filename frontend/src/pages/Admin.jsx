import { useState, useCallback } from "react";
import ApplicationCard from "@/components/ApplicationCard";
import { fetchApplications } from "@/lib/api";

const ADMIN_PASSWORD = "admin123";

const statusFilters = ["All", "New", "Reviewed", "Shortlisted", "Rejected"];

const Admin = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [filter, setFilter] = useState("All");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  const loadApplications = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError("");
      const data = await fetchApplications();
      setApplications(data);
    } catch {
      setLoadError(
        "Failed to fetch applications. Make sure the backend server is running.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setPasswordError("");
      loadApplications();
    } else {
      setPasswordError('Incorrect password. Try "admin123"');
    }
  };

  if (!authenticated) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[#F8F8FD]">
        <div className="mx-4 w-full max-w-sm rounded-xl bg-white p-8 shadow-lg">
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
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h1 className="font-clashDisplay text-2xl font-semibold text-textDarkColor">
              Admin Portal
            </h1>
            <p className="mt-1 text-sm text-textGrayColor">
              Enter password to access the dashboard
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
                placeholder="Enter admin password"
                className={`w-full rounded-lg border px-4 py-3 text-textDarkColor transition outline-none focus:border-primaryColor ${
                  passwordError ? "border-red-400" : "border-gray-300"
                }`}
              />
              {passwordError && (
                <p className="mt-1 text-sm text-red-500">{passwordError}</p>
              )}
            </div>
            <button type="submit" className="primary-btn w-full">
              Login
            </button>
          </form>
        </div>
      </section>
    );
  }

  const filtered =
    filter === "All"
      ? applications
      : applications.filter((app) => app.status === filter);

  const counts = {
    All: applications.length,
    New: applications.filter((a) => a.status === "New").length,
    Reviewed: applications.filter((a) => a.status === "Reviewed").length,
    Shortlisted: applications.filter((a) => a.status === "Shortlisted").length,
    Rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  return (
    <section className="min-h-[70vh] bg-[#F8F8FD] py-10">
      <div className="container">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-clashDisplay text-3xl font-semibold text-textDarkColor">
              Applications Dashboard
            </h1>
            <p className="mt-1 text-textGrayColor">
              {applications.length} total application
              {applications.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setAuthenticated(false);
              setPassword("");
            }}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-textDarkColor transition hover:bg-gray-50"
          >
            Logout
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === status
                  ? "bg-primaryColor text-white"
                  : "bg-white text-textGrayColor hover:bg-gray-100"
              }`}
            >
              {status}{" "}
              <span className="ml-1 opacity-70">({counts[status]})</span>
            </button>
          ))}
        </div>

        {/* Applications List */}
        {loading ? (
          <div className="rounded-xl bg-white py-20 text-center shadow-sm">
            <p className="text-lg text-textGrayColor">
              Loading applications...
            </p>
          </div>
        ) : loadError ? (
          <div className="rounded-xl bg-white py-20 text-center shadow-sm">
            <p className="text-lg text-red-500">{loadError}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl bg-white py-20 text-center shadow-sm">
            <p className="text-lg text-textGrayColor">
              {applications.length === 0
                ? "No applications received yet. Applications will appear here when candidates apply for jobs."
                : `No ${filter.toLowerCase()} applications.`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {[...filtered]
              .sort(
                (a, b) =>
                  new Date(b.appliedAt).getTime() -
                  new Date(a.appliedAt).getTime(),
              )
              .map((app) => (
                <ApplicationCard
                  key={app.id}
                  application={app}
                  onStatusChange={loadApplications}
                />
              ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Admin;

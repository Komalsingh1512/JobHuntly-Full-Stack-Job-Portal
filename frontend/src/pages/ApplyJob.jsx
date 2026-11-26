import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { fetchJobById, submitApplication } from "@/lib/api";

const ApplyJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resumeLink: "",
    coverLetter: "",
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadJob() {
      try {
        const data = await fetchJobById(id);
        if (!ignore) {
          setJob(data);
        }
      } catch (error) {
        console.error("Failed to load job:", error);
        if (!ignore) {
          setJob(null);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadJob();

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-textGrayColor">Loading job...</p>
      </section>
    );
  }

  if (!job) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 font-clashDisplay text-3xl font-semibold text-textDarkColor">
            Job Not Found
          </h1>
          <Link to="/find-jobs" className="primary-btn inline-block">
            Browse Jobs
          </Link>
        </div>
      </section>
    );
  }

  if (submitted) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-[#F8F8FD]">
        <div className="mx-4 max-w-md rounded-xl bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-8 w-8 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="mb-2 font-clashDisplay text-2xl font-semibold text-textDarkColor">
            Application Submitted!
          </h1>
          <p className="mb-6 text-textGrayColor">
            Your application for <strong>{job.title}</strong> at{" "}
            <strong>{job.company}</strong> has been submitted successfully.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link to="/find-jobs" className="primary-btn inline-block">
              Browse More Jobs
            </Link>
            <button
              type="button"
              onClick={() => navigate(`/jobs/${job.id}`)}
              className="rounded-md border border-primaryColor px-5 py-[10px] font-bold text-primaryColor transition duration-300 hover:bg-primaryColor/10"
            >
              Back to Job
            </button>
          </div>
        </div>
      </section>
    );
  }

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.coverLetter.trim())
      newErrors.coverLetter = "Cover letter is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      setSubmitError("");
      await submitApplication({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        ...formData,
      });
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error.message || "Could not submit application. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  return (
    <section className="bg-[#F8F8FD] py-10">
      <div className="container max-w-2xl">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-textGrayColor">
          <Link to="/" className="hover:text-primaryColor">
            Home
          </Link>
          <span>/</span>
          <Link to="/find-jobs" className="hover:text-primaryColor">
            Jobs
          </Link>
          <span>/</span>
          <Link to={`/jobs/${job.id}`} className="hover:text-primaryColor">
            {job.title}
          </Link>
          <span>/</span>
          <span className="text-textDarkColor">Apply</span>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-lg shadow-gray-200/50 md:p-8">
          {/* Job Info */}
          <div className="mb-6 flex items-center gap-4 rounded-lg bg-[#F8F8FD] p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-2 shadow-sm">
              <img
                src={job.logo}
                className="h-8 w-8 object-contain"
                alt={job.company}
              />
            </div>
            <div>
              <h2 className="font-clashDisplay text-lg font-semibold text-textDarkColor">
                {job.title}
              </h2>
              <p className="text-sm text-textGrayColor">
                {job.company} &middot; {job.location}
              </p>
            </div>
          </div>

          <h1 className="mb-6 font-clashDisplay text-2xl font-semibold text-textDarkColor">
            Submit your application
          </h1>

          {submitError && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-1 block text-sm font-medium text-textDarkColor"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full rounded-lg border px-4 py-3 text-textDarkColor transition outline-none focus:border-primaryColor ${
                  errors.name ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-textDarkColor"
              >
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className={`w-full rounded-lg border px-4 py-3 text-textDarkColor transition outline-none focus:border-primaryColor ${
                  errors.email ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="mb-1 block text-sm font-medium text-textDarkColor"
              >
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className={`w-full rounded-lg border px-4 py-3 text-textDarkColor transition outline-none focus:border-primaryColor ${
                  errors.phone ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
              )}
            </div>

            {/* Resume Link */}
            <div>
              <label
                htmlFor="resumeLink"
                className="mb-1 block text-sm font-medium text-textDarkColor"
              >
                Resume Link{" "}
                <span className="text-textGrayColor">(optional)</span>
              </label>
              <input
                type="url"
                id="resumeLink"
                name="resumeLink"
                value={formData.resumeLink}
                onChange={handleChange}
                placeholder="https://drive.google.com/your-resume"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-textDarkColor transition outline-none focus:border-primaryColor"
              />
            </div>

            {/* Cover Letter */}
            <div>
              <label
                htmlFor="coverLetter"
                className="mb-1 block text-sm font-medium text-textDarkColor"
              >
                Cover Letter <span className="text-red-500">*</span>
              </label>
              <textarea
                id="coverLetter"
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleChange}
                rows={6}
                placeholder="Tell us why you're a great fit for this role..."
                className={`w-full resize-none rounded-lg border px-4 py-3 text-textDarkColor transition outline-none focus:border-primaryColor ${
                  errors.coverLetter ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.coverLetter && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.coverLetter}
                </p>
              )}
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="primary-btn flex-1 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </button>
              <Link
                to={`/jobs/${job.id}`}
                className="flex-1 rounded-md border border-gray-300 px-5 py-[10px] text-center font-bold text-textDarkColor transition duration-300 hover:bg-gray-50"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ApplyJob;

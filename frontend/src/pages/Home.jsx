import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchJobs } from "@/lib/api";
import { categories } from "@/data";

const HomePage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs()
      .then((data) => setJobs(data))
      .catch((error) => console.error("Failed to load jobs:", error))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(
      search ? `/find-jobs?q=${encodeURIComponent(search)}` : "/find-jobs",
    );
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="border-b-2 border-blue-200 bg-blue-50 px-4 py-12 text-center">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Welcome to JobHuntly
        </h1>
        <p className="mb-6 text-gray-600">
          Find your dream job from {jobs.length}+ available positions
        </p>

        <form onSubmit={handleSearch} className="mx-auto flex max-w-lg gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs..."
            className="flex-1 rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="rounded bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700"
          >
            Search
          </button>
        </form>
      </div>

      {/* Categories */}
      <div className="border-b border-gray-200 px-4 py-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            Browse by Category
          </h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  navigate(`/find-jobs?q=${encodeURIComponent(cat.name)}`)
                }
                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:border-blue-400 hover:bg-blue-50"
              >
                {cat.name} <span className="text-gray-400">({cat.jobs})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Jobs */}
      <div className="px-4 py-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">Featured Jobs</h2>
            <Link
              to="/find-jobs"
              className="text-sm text-blue-600 underline hover:text-blue-800"
            >
              View All Jobs →
            </Link>
          </div>

          {loading ? (
            <p className="py-8 text-center text-gray-500">Loading jobs...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-300 text-left text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border-b border-gray-300 px-4 py-3 font-semibold text-gray-700">
                      Job Title
                    </th>
                    <th className="border-b border-gray-300 px-4 py-3 font-semibold text-gray-700">
                      Company
                    </th>
                    <th className="hidden border-b border-gray-300 px-4 py-3 font-semibold text-gray-700 sm:table-cell">
                      Location
                    </th>
                    <th className="hidden border-b border-gray-300 px-4 py-3 font-semibold text-gray-700 md:table-cell">
                      Type
                    </th>
                    <th className="hidden border-b border-gray-300 px-4 py-3 font-semibold text-gray-700 md:table-cell">
                      Salary
                    </th>
                    <th className="border-b border-gray-300 px-4 py-3 font-semibold text-gray-700">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.slice(0, 8).map((job, index) => (
                    <tr
                      key={job.id}
                      className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="border-b border-gray-200 px-4 py-3 font-medium text-gray-800">
                        {job.title}
                      </td>
                      <td className="border-b border-gray-200 px-4 py-3 text-gray-600">
                        {job.company}
                      </td>
                      <td className="hidden border-b border-gray-200 px-4 py-3 text-gray-600 sm:table-cell">
                        {job.location}
                      </td>
                      <td className="hidden border-b border-gray-200 px-4 py-3 md:table-cell">
                        <span
                          className={`inline-block rounded px-2 py-1 text-xs font-medium ${
                            job.type === "Full-Time"
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {job.type}
                        </span>
                      </td>
                      <td className="hidden border-b border-gray-200 px-4 py-3 text-gray-600 md:table-cell">
                        ${job.salary}/hr
                      </td>
                      <td className="border-b border-gray-200 px-4 py-3">
                        <Link
                          to={`/jobs/${job.id}`}
                          className="rounded bg-blue-600 px-3 py-1 text-xs text-white hover:bg-blue-700"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-4 text-center">
            <Link
              to="/find-jobs"
              className="inline-block rounded bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              See All Jobs
            </Link>
          </div>
        </div>
      </div>

      {/* Simple Stats */}
      <div className="border-t border-gray-200 bg-gray-50 px-4 py-8">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 text-center md:grid-cols-4">
          <div className="rounded border border-gray-200 bg-white p-4">
            <div className="text-2xl font-bold text-blue-600">
              {jobs.length}+
            </div>
            <div className="text-sm text-gray-500">Jobs Available</div>
          </div>
          <div className="rounded border border-gray-200 bg-white p-4">
            <div className="text-2xl font-bold text-blue-600">50+</div>
            <div className="text-sm text-gray-500">Companies</div>
          </div>
          <div className="rounded border border-gray-200 bg-white p-4">
            <div className="text-2xl font-bold text-blue-600">
              {categories.length}
            </div>
            <div className="text-sm text-gray-500">Categories</div>
          </div>
          <div className="rounded border border-gray-200 bg-white p-4">
            <div className="text-2xl font-bold text-blue-600">1000+</div>
            <div className="text-sm text-gray-500">Users</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

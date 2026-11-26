import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { RiSearchLine } from "react-icons/ri";
import { SlHeart } from "react-icons/sl";
import { IoMdTime } from "react-icons/io";
import { fetchJobs } from "@/lib/api";

const FindJobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(activeQuery);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadJobs() {
      try {
        const data = await fetchJobs(activeQuery);
        if (!ignore) {
          setJobs(data);
          setError("");
        }
      } catch {
        if (!ignore) {
          setError(
            "Could not connect to backend server. Make sure it is running.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadJobs();

    return () => {
      ignore = true;
    };
  }, [activeQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  return (
    <section className="bg-[#F8F8FD] py-10">
      <div className="container">
        <div className="mb-10">
          <h1 className="mb-2 font-clashDisplay text-3xl font-semibold text-textDarkColor md:text-4xl">
            Find your <span className="text-secondryColor">dream job</span>
          </h1>
          <p className="text-textGrayColor">
            Browse through {jobs.length}+ jobs available
          </p>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mb-10 flex items-center gap-4 rounded-lg bg-white p-4 shadow-lg shadow-gray-200/50"
        >
          <div className="flex flex-1 items-center gap-3">
            <RiSearchLine className="shrink-0 text-lg text-textGrayColor" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Job title, keyword, or company"
              className="w-full text-textDarkColor outline-none placeholder:text-textGrayColor/60"
            />
          </div>
          <button type="submit" className="primary-btn shrink-0">
            Search
          </button>
        </form>

        {/* Results count */}
        {activeQuery && (
          <p className="mb-6 text-sm text-textGrayColor">
            Showing {jobs.length} results for &quot;{activeQuery}&quot;
          </p>
        )}

        {/* Job Grid */}
        {loading ? (
          <div className="py-20 text-center">
            <p className="text-lg text-textGrayColor">Loading jobs...</p>
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="text-lg text-red-500">{error}</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-lg text-textGrayColor">
              No jobs found. Try a different search term.
            </p>
          </div>
        ) : (
          <div className="grid w-full gap-6 md:grid-cols-2 xl:grid-cols-3">
            {jobs.map((job) => (
              <Link
                to={`/jobs/${job.id}`}
                key={job.id}
                className="relative cursor-pointer rounded-xl border border-gray-400/40 bg-white p-5 transition duration-300 hover:border-primaryColor hover:shadow-xl hover:shadow-gray-100 md:p-6 lg:p-7"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex w-full items-start gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white p-2 shadow-[inset_0px_0px_25px_#e7dbff8d]">
                      <img
                        src={job.logo}
                        className="h-8 w-8 object-contain"
                        alt={job.company}
                      />
                    </div>
                    <div className="flex w-full justify-between">
                      <div className="flex flex-col items-start gap-1">
                        <h3 className="line-clamp-1 font-clashDisplay text-lg font-semibold text-textDarkColor sm:text-xl">
                          {job.title}
                        </h3>
                        <p className="flex items-center gap-[6px] text-sm font-semibold text-textGrayColor/80">
                          <span>{job.company}</span>
                          <span className="h-1 w-1 rounded-full bg-textDarkColor/70"></span>
                          <span>{job.location}</span>
                        </p>
                      </div>
                      <button
                        onClick={(e) => e.preventDefault()}
                        type="button"
                        title="Add to favorites"
                        aria-label="Add to favorites"
                        className="group flex h-8 w-8 items-center justify-center rounded-full border border-gray-100 bg-gray-300/10 transition-all duration-300 hover:border-primaryColor/20 hover:bg-primaryColor/10"
                      >
                        <SlHeart className="text-sm text-gray-400 transition-all duration-300 group-hover:text-primaryColor" />
                      </button>
                    </div>
                  </div>
                </div>

                <ul className="mt-5 mb-4 flex items-center gap-1">
                  {job.roles.map((role, index) => (
                    <li
                      className={`${
                        index === 0
                          ? "bg-[#6a1fff15] text-[#6a1fffd8]"
                          : index === 1
                            ? "bg-[#16a34a1f] text-[#16a34a]"
                            : "bg-[#ff832a1f] text-[#ff832ae5]"
                      } shrink-0 rounded-full px-3 py-[6px] text-xs font-semibold text-nowrap md:text-sm lg:px-4`}
                      key={index}
                    >
                      {role}
                    </li>
                  ))}
                </ul>

                <p className="line-clamp-2 text-base leading-7 font-medium text-gray-700/85">
                  {job.description}
                </p>

                <div className="my-6 h-px w-full bg-textGrayColor/20"></div>
                <div className="flex items-center justify-between">
                  <h3 className="font-clashDisplay text-sm font-semibold text-textDarkColor/80 sm:text-base">
                    ${job.salary}{" "}
                    <span className="text-textGrayColor">/hr</span>
                  </h3>
                  <div className="flex items-center gap-2">
                    <IoMdTime className="text-lg text-textGrayColor" />
                    <p className="text-sm font-medium text-textGrayColor">
                      {job.type}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FindJobs;

import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { IoMdTime } from "react-icons/io";
import { SlLocationPin } from "react-icons/sl";
import { fetchJobById } from "@/lib/api";

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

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
        <p className="text-lg text-textGrayColor">Loading job details...</p>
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
          <p className="mb-6 text-textGrayColor">
            The job you are looking for does not exist.
          </p>
          <Link to="/find-jobs" className="primary-btn inline-block">
            Browse Jobs
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F8F8FD] py-10">
      <div className="container">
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
          <span className="text-textDarkColor">{job.title}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white p-6 shadow-lg shadow-gray-200/50 md:p-8">
              {/* Header */}
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-[inset_0px_0px_25px_#e7dbff8d]">
                  <img
                    src={job.logo}
                    className="h-10 w-10 object-contain"
                    alt={job.company}
                  />
                </div>
                <div className="flex-1">
                  <h1 className="mb-1 font-clashDisplay text-2xl font-semibold text-textDarkColor md:text-3xl">
                    {job.title}
                  </h1>
                  <p className="text-lg text-textGrayColor">{job.company}</p>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {job.roles.map((role, index) => (
                  <span
                    key={index}
                    className={`${
                      index === 0
                        ? "bg-[#6a1fff15] text-[#6a1fffd8]"
                        : index === 1
                          ? "bg-[#16a34a1f] text-[#16a34a]"
                          : "bg-[#ff832a1f] text-[#ff832ae5]"
                    } rounded-full px-4 py-2 text-sm font-semibold`}
                  >
                    {role}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="mb-3 font-clashDisplay text-xl font-semibold text-textDarkColor">
                  About this role
                </h2>
                <p className="leading-7 text-gray-700/85">{job.description}</p>
              </div>

              {/* Responsibilities */}
              <div className="mb-8">
                <h2 className="mb-3 font-clashDisplay text-xl font-semibold text-textDarkColor">
                  Responsibilities
                </h2>
                <ul className="list-inside list-disc space-y-2 text-gray-700/85">
                  <li>
                    Collaborate with cross-functional teams to define and
                    implement solutions
                  </li>
                  <li>Write clean, maintainable, and efficient code</li>
                  <li>
                    Participate in code reviews and provide constructive
                    feedback
                  </li>
                  <li>Troubleshoot, debug, and upgrade existing systems</li>
                  <li>
                    Contribute to the development of technical documentation
                  </li>
                </ul>
              </div>

              {/* Requirements */}
              <div>
                <h2 className="mb-3 font-clashDisplay text-xl font-semibold text-textDarkColor">
                  Requirements
                </h2>
                <ul className="list-inside list-disc space-y-2 text-gray-700/85">
                  <li>2+ years of relevant experience</li>
                  <li>Strong problem-solving skills and attention to detail</li>
                  <li>Excellent communication and teamwork abilities</li>
                  <li>Ability to work in a fast-paced environment</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl bg-white p-6 shadow-lg shadow-gray-200/50">
              <h3 className="mb-4 font-clashDisplay text-lg font-semibold text-textDarkColor">
                Job Overview
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primaryColor/10">
                    <SlLocationPin className="text-primaryColor" />
                  </div>
                  <div>
                    <p className="text-sm text-textGrayColor">Location</p>
                    <p className="font-medium text-textDarkColor">
                      {job.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primaryColor/10">
                    <IoMdTime className="text-lg text-primaryColor" />
                  </div>
                  <div>
                    <p className="text-sm text-textGrayColor">Job Type</p>
                    <p className="font-medium text-textDarkColor">{job.type}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primaryColor/10">
                    <span className="font-semibold text-primaryColor">$</span>
                  </div>
                  <div>
                    <p className="text-sm text-textGrayColor">Salary</p>
                    <p className="font-medium text-textDarkColor">
                      ${job.salary}/hr
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primaryColor/10">
                    <span className="text-sm font-semibold text-primaryColor">
                      {job.application}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-textGrayColor">Applications</p>
                    <p className="font-medium text-textDarkColor">
                      {job.application} applicants
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-6 h-px w-full bg-textGrayColor/20"></div>

              <p className="mb-4 flex items-center gap-2 text-sm text-textGrayColor">
                <IoMdTime className="text-lg" />
                Posted {job.date}
              </p>

              <Link
                to={`/jobs/${job.id}/apply`}
                className="primary-btn block w-full text-center"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobDetail;

import { jobs } from "../data/jobs";
import JobCard from "../components/JobCard";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const Jobs = () => {
  const location = useLocation();
  const initialQuery = location.state?.query || "";

  const [search, setSearch] = useState(initialQuery);
  const [jobType, setJobType] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesType = jobType === "All" || job.type === jobType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="px-10 py-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Job Listings</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 rounded-lg border border-gray-300 w-full md:w-1/2"
        />

        <select
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
          className="p-3 rounded-lg border border-gray-300 w-full md:w-1/4"
        >
          <option value="All">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
        </select>
      </div>

      {filteredJobs.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No jobs found matching your criteria.</p>
      )}
    </div>
  );
};

export default Jobs;

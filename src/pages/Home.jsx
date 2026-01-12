import { jobs } from "../data/jobs.js";
import JobCard from "../components/JobCard";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate("/jobs", { state: { query } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-sky-500 text-white py-20 px-10 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Dream Job
          </h1>
          <p className="text-lg mb-6">
            Explore thousands of job opportunities with all the information you
            need. Your next career move starts here.
          </p>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Search jobs...."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="p-3 rounded-lg text-gray-700 w-full md:w-64"
            />
            <button
              onClick={handleSearch}
              className="bg-white text-sky-500 font-semibold px-6 rounded-lg hover:bg-gray-100 transition"
            >
              Search
            </button>
          </div>
        </div>
        <div className="md:w-1/2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Job illustration"
            className="w-full max-w-md mx-auto"
          />
        </div>
      </section>
      <section className="px-10 py-12">
        <h2 className="text-3xl font-bold mb-6">Featured Jobs</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.slice(0, 3).map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

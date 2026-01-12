import React from "react";
import { Link } from "react-router-dom";

const JobCard = ({ job }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-6 mb-6 shadow hover:shadow-lg transition cursor-pointer bg-white">
      <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
      <p className="text-gray-500 mb-1">{job.company}</p>
      <p className="text-gray-700 mb-4">{job.location}</p>
      <div className="flex justify-between items-center">
        <span className="bg-sky-400 text-white px-3 py-1 rounded text-sm font-medium">
          {job.type}
        </span>
        <Link
          to={`/jobs/${job.id}`}
          className="text-blue-600 font-medium hover:underline"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;

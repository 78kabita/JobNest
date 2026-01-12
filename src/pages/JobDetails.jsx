import { Link, useParams } from "react-router-dom";
import { jobs } from "../data/jobs";

const JobDetails = () => {
  const { id } = useParams();
  const job = jobs.find((job) => job.id === parseInt(id));

  if (!job) {
    return (
      <div className="px-10 py-12">
        <h1 className="text-2xl font-bold mb-4">Job not found</h1>
        <Link to="/jobs" className="text-blue-600 hover:underline">
          Back to Jobs
        </Link>
      </div>
    );
  }
  return (
    <div className="px-10 py-12 min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-4">{job.title}</h1>
        <p className="text-gray-600 mb-2">
          <span className="font-semibold">Company:</span> {job.company}
        </p>
        <p className="text-gray-600 mb-2">
          <span className="font-semibold">Location:</span> {job.location}
        </p>
        <p className="text-gray-600 mb-4">
          <span className="font-semibold">Type:</span> {job.location}
        </p>

        <hr className="my-4" />

        <h2 className="text-2xl font-semibold mb-2">Job Description</h2>
        <p className="text-gray-700 mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea facere,
          nulla eaque delectus amet provident, fuga molestiae recusandae atque
          quos reiciendis error quae veniam nostrum commodi nobis voluptatibus
          rem minus.
        </p>

        <h2 className="text-2xl font-semibold mb-2">Responsibilities</h2>
        <ul className="list-disc list-inside mb-4 text-gray-700">
          <li>Develop and maintain web applications</li>
          <li>Collaborate with cross-functional teams</li>
          <li>Write clean, scalable code</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-2">Requirements</h2>
        <ul className="list-disc list-inside text-gray-700 mb-6">
          <li>2+ years of experience in relevant field</li>
          <li>Proficient in React.js, JavaScript, CSS</li>
          <li>Good problem-solving skills</li>
        </ul>
        <button className="bg-sky-500 text-white px-6 py-3 rounded-lg hover:bg-sky-600 transition">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default JobDetails;

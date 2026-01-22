import { useState } from "react";
import { TrashIcon, PencilIcon } from "@heroicons/react/24/outline";
import { useSearch } from "../context/SearchContext";
import { useJobs } from "../context/JobsContext";

const Jobs = () => {
  const { jobs, addJob, deleteJob, updateJob } = useJobs();
  const { query } = useSearch();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [editing, setEditing] = useState(null);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleSubmit = () => {
    if (!title || !company) return;

    if (editing) {
      updateJob({ id: editing, title, company });
      setEditing(null);
    } else {
      addJob({ title, company });
    }

    setTitle("");
    setCompany("");
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Jobs Management
      </h2>

      {/* FORM */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Job title"
          className="flex-1 px-4 py-2 rounded bg-white dark:bg-gray-800 border dark:border-gray-700"
        />
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company"
          className="flex-1 px-4 py-2 rounded bg-white dark:bg-gray-800 border dark:border-gray-700"
        />
        <button
          onClick={handleSubmit}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded"
        >
          {editing ? "Update" : "Add"}
        </button>
      </div>

      {/* LIST */}
      <div className="grid gap-4">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700"
          >
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {job.title}
              </h3>
              <p className="text-sm text-gray-500">{job.company}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setEditing(job.id);
                  setTitle(job.title);
                  setCompany(job.company);
                }}
              >
                <PencilIcon className="h-5 w-5 text-indigo-500" />
              </button>

              <button onClick={() => deleteJob(job.id)}>
                <TrashIcon className="h-5 w-5 text-red-500" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;

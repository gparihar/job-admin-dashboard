import { useSavedJobs } from "../context/SavedJobsContext";

const Saved = () => {
  const { savedJobs } = useSavedJobs();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Saved Jobs
      </h2>

      {savedJobs.length === 0 ? (
        <p className="text-gray-500">No saved jobs yet</p>
      ) : (
        <div className="grid gap-4">
          {savedJobs.map((job) => (
            <div
              key={job.id}
              className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {job.title}
              </h3>
              <p className="text-sm text-gray-500">{job.company}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Saved;

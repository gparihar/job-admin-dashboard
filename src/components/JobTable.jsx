function JobTable({ jobs }) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6">
      <h3 className="text-white font-semibold mb-4">
        Job Listings
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="text-left py-3">Title</th>
              <th>Type</th>
              <th>Status</th>
              <th>Company</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="border-b border-slate-700 hover:bg-slate-700/40"
              >
                <td className="py-3 text-white">{job.title}</td>
                <td className="text-slate-300">{job.type}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs
                      ${
                        job.status === "Open"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                  >
                    {job.status}
                  </span>
                </td>
                <td className="text-slate-300">{job.company}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default JobTable;

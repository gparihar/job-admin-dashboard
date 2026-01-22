function AddJob() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        Add New Job
      </h1>

      <form className="max-w-xl space-y-4 bg-white p-6 rounded-lg shadow">
        <div>
          <label className="block text-sm font-medium mb-1">
            Job Title
          </label>
          <input
            type="text"
            className="w-full border border-slate-300 rounded-lg px-3 py-2"
            placeholder="Frontend Developer"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Company
          </label>
          <input
            type="text"
            className="w-full border border-slate-300 rounded-lg px-3 py-2"
            placeholder="Google"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Job Type
          </label>
          <select className="w-full border border-slate-300 rounded-lg px-3 py-2">
            <option>Internship</option>
            <option>Full-time</option>
            <option>Part-time</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Status
          </label>
          <select className="w-full border border-slate-300 rounded-lg px-3 py-2">
            <option>Open</option>
            <option>Closed</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Job
        </button>
      </form>
    </div>
  );
}

export default AddJob;

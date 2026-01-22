import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const weeklyData = [
  { day: "Mon", jobs: 1 },
  { day: "Tue", jobs: 0 },
  { day: "Wed", jobs: 1 },
  { day: "Thu", jobs: 1 },
  { day: "Fri", jobs: 1 },
];

function Charts({ jobs }) {
  const jobTypeData = [
    {
      name: "Internship",
      count: jobs.filter((j) => j.type === "Internship").length,
    },
    {
      name: "Full-Time",
      count: jobs.filter((j) => j.type === "Full-Time").length,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Line Chart */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <h3 className="text-white font-semibold mb-4">
          Jobs Posted This Week
        </h3>

        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="day" stroke="#cbd5f5" />
            <YAxis stroke="#cbd5f5" />
            <Tooltip />
            <Line type="monotone" dataKey="jobs" stroke="#38bdf8" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <h3 className="text-white font-semibold mb-4">
          Job Types Distribution
        </h3>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={jobTypeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#cbd5f5" />
            <YAxis stroke="#cbd5f5" />
            <Tooltip />
            <Bar dataKey="count" fill="#a78bfa" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Charts;

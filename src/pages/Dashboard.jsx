import {
  BriefcaseIcon,
  BookmarkIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import DashboardChart from "../components/DashboardChart";

const stats = [
  {
    title: "Total Jobs",
    value: 124,
    icon: BriefcaseIcon,
  },
  {
    title: "Saved Jobs",
    value: 18,
    icon: BookmarkIcon,
  },
  {
    title: "Applicants",
    value: 342,
    icon: UsersIcon,
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Dashboard
      </h2>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 flex items-center gap-4"
            >
              <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-500/20">
                <Icon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{item.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* CHART */}
      <DashboardChart />
    </div>
  );
};

export default Dashboard;

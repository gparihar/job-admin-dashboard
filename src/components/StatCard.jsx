import { motion } from "framer-motion";

const gradients = {
  blue: "from-blue-500 to-cyan-500",
  green: "from-green-500 to-emerald-500",
  violet: "from-violet-500 to-purple-500",
  orange: "from-orange-500 to-amber-500",
};

function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.04 }}
      className="relative overflow-hidden rounded-2xl bg-slate-800 p-6 shadow-lg"
    >
      {/* Gradient circle */}
      <div
        className={`absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br ${gradients[color]} opacity-20`}
      />

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <h2 className="text-3xl font-bold text-white mt-1">
            {value}
          </h2>
        </div>

        {Icon && (
          <div
            className={`p-3 rounded-xl bg-gradient-to-br ${gradients[color]} text-white`}
          >
            <Icon className="h-6 w-6" />
          </div>
        )}
      </div>

      <p className="text-sm text-green-400 mt-4">
        {change} from last week
      </p>
    </motion.div>
  );
}

export default StatCard;

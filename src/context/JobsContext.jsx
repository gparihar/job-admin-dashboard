import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const JobsContext = createContext();

export const JobsProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🌐 Fetch jobs from API (initial load)
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();

        const formattedJobs = data.products.slice(0, 10).map((item) => ({
          id: item.id,
          title: item.title,
          company: item.brand || "Unknown",
        }));

        setJobs(formattedJobs);
      } catch (err) {
        toast.error("Failed to load jobs");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // ➕ Add job
  const addJob = (job) => {
    setJobs((prev) => [
      ...prev,
      { ...job, id: Date.now() },
    ]);
    toast.success("Job added");
  };

  // ✏️ Update job
  const updateJob = (updatedJob) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === updatedJob.id ? updatedJob : job
      )
    );
    toast.success("Job updated");
  };

  // 🗑️ Delete job
  const deleteJob = (id) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
    toast.success("Job deleted");
  };

  return (
    <JobsContext.Provider
      value={{
        jobs,
        loading,
        addJob,
        updateJob,
        deleteJob,
      }}
    >
      {children}
    </JobsContext.Provider>
  );
};

export const useJobs = () => useContext(JobsContext);

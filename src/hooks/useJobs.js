import { useEffect, useState } from "react";
import jobsData from "../data/jobs";

export default function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setJobs(jobsData);
      setLoading(false);
    }, 800);
  }, []);

  return { jobs, loading };
}

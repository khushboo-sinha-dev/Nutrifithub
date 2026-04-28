import Layout from "../layouts/Layout";
import { useEffect, useState } from "react";
import { getWorkoutLogs, deleteWorkoutLog } from "../api/workoutApi";
import { useNavigate, useLocation } from "react-router-dom";
import SkeletonList from "../components/SkeletonList";

export default function Workouts() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    const loadLogs = async () => {
      try {
        const res = await getWorkoutLogs();
        const logsData = res.data?.data ?? res.data ?? [];
        console.log("Workout list API response:", res);
        setLogs(Array.isArray(logsData) ? logsData : []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    loadLogs();
  }, [location, navigate]);

  const handleDelete = async (id) => {
    try {
      await deleteWorkoutLog(id);
      setLogs((prev) => prev.filter((log) => log.id !== id)); // remove from state
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Workout History 🏋️</h1>

        <button
          onClick={() => navigate("/trackworkout")}
          className="bg-green-600 text-white px-5 py-2 rounded"
        >
          + Log Workout
        </button>
      </div>

      
      {loading && <SkeletonList count={5}/>}    
      
      {!loading && logs.length === 0 && (
        <p className="text-gray-500 text-lg">No workouts logged yet</p>
      )}

      <div className="grid gap-4">
        {logs.map((log) => (
          <div
            key={log.id}
            className="bg-white shadow rounded-xl p-4 flex justify-between"
          >
            <div>
              <p className="font-semibold">{log.workoutName}</p>

              <p className="text-gray-400 text-sm">{log.logDate}</p>
            </div>

            <div className="text-right">
              <p className="font-bold text-green-600">
                {log.durationMinutes} mins
              </p>

              <button
                onClick={() => handleDelete(log.id)}
                className="text-red-500 text-sm mt-1"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}

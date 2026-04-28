import Layout from "../layouts/Layout";
import { useEffect, useState } from "react";
import { getWaterLogs, deleteWaterLog } from "../api/waterApi";
import { useNavigate, useLocation } from "react-router-dom";
import SkeletonList from "../components/SkeletonList";

export default function Water() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  const loadLogs = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    try {
      const res = await getWaterLogs();
      const waterData = res.data?.data ?? res.data ?? [];
      console.log("Water list API response:", res);
      setLogs(Array.isArray(waterData) ? waterData : []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, [location, navigate]);

  const del = async (id) => {
    try {
      await deleteWaterLog(id);

      // reload optional
      // await loadLogs();

      setLogs((prev) => prev.filter((l) => l.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Water Logs 💧</h1>

        <button
          onClick={() => navigate("/trackwater")}
          className="bg-green-600 text-white px-5 py-2 rounded"
        >
          + Log Water
        </button>
      </div>

      {loading && <SkeletonList count={3}/>}

      {!loading && logs.length === 0 && (
        <p className="text-gray-500">No water logs yet</p>
      )}

      {logs.map((l) => (
        <div
          key={l.id}
          className="p-4 bg-white shadow mb-3 flex justify-between"
        >
          <span>{l.glasses} glasses</span>

          <button onClick={() => del(l.id)} className="text-red-500">
            Delete
          </button>
        </div>
      ))}
    </Layout>
  );
}

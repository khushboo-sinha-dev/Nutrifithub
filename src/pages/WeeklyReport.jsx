import Layout from "../layouts/Layout";
import { useEffect, useState } from "react";
import { getWeeklyReport } from "../api/reportApi";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function WeeklyReport() {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getWeeklyReport();
      console.log("Weekly report API response:", res);

      const payload = res.data?.data ?? res.data ?? {};
      const meals =
        payload.meals ??
        payload.weeklyReport ??
        payload.report ??
        payload.data ??
        payload ??
        [];

      const normalizedMeals = Array.isArray(meals)
        ? meals
        : Array.isArray(payload)
        ? payload
        : [];

      const formatted = normalizedMeals.map((item) => {
        const dateValue =
          item.date || item.day || item.logDate || item.createdAt || item.timestamp;
        const caloriesValue =
          item.total ?? item.calories ?? item.totalCalories ?? item.value ?? 0;
        const parsedDate = new Date(dateValue);

        return {
          day: isNaN(parsedDate.getTime())
            ? item.day || "Unknown"
            : parsedDate.toLocaleDateString("en-US", { weekday: "short" }),
          calories: Number(caloriesValue) || 0,
        };
      });

      setData(formatted);

      if (formatted.length === 0) {
        setError("No weekly report data available.");
      }
    } catch (err) {
      console.error("Weekly report error:", err.response ?? err);
      setError("Failed to load weekly report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-6">
        Weekly Report 📊
      </h1>

      {/* 🔄 Loading */}
      {loading && <p>Loading data...</p>}

      {/* ❌ Error */}
      {error && <p className="text-red-500">{error}</p>}

      {/* 📊 Chart */}
      {!loading && !error && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">

          <h2 className="text-xl font-semibold mb-4">
            Calories Trend
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="calories"
                stroke="#16a34a"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>

        </div>
      )}

    </Layout>
  );
}
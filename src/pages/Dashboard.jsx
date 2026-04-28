import { useNavigate } from "react-router-dom";
import Layout from "../layouts/Layout";
import { useEffect, useState } from "react";
import { getMealsByDate } from "../api/mealApi";
import { getWorkoutLogsByDate } from "../api/workoutApi";
import { getWaterLogsByDate } from "../api/waterApi";
import SkeletonStat from "../components/SkeletonStat";

export default function Dashboard() {
  const navigate = useNavigate();

  const [calories, setCalories] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [water, setWater] = useState(0);
  const [meals, setMeals] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    const loadDashboardData = async () => {
      try {
        const today = new Date().toLocaleDateString("en-CA");

        const resMeals = await getMealsByDate(today);
        const mealsData = resMeals.data?.data ?? resMeals.data ?? [];
        console.log("Meals API response:", resMeals);
        setMeals(Array.isArray(mealsData) ? mealsData : []);

        const totalCalories = (Array.isArray(mealsData) ? mealsData : []).reduce(
          (sum, m) => sum + (m.calories || 0) * (m.quantity || 0),
          0,
        );
        setCalories(totalCalories);

        const resWorkout = await getWorkoutLogsByDate(today);
        const workoutsData = resWorkout.data?.data ?? resWorkout.data ?? [];
        console.log("Workouts API response:", resWorkout);
        setWorkouts(Array.isArray(workoutsData) ? workoutsData : []);

        const totalMinutes = (Array.isArray(workoutsData) ? workoutsData : []).reduce(
          (sum, w) => sum + (w.durationMinutes || 0),
          0,
        );
        setMinutes(totalMinutes);

        const resWater = await getWaterLogsByDate(today);
        const waterLogs = resWater.data?.data ?? resWater.data ?? [];
        console.log("Water API response:", resWater);

        const totalGlasses = Array.isArray(waterLogs)
          ? waterLogs.reduce((sum, w) => sum + (w.glasses || 0), 0)
          : 0;
        setWater(totalGlasses);
      } catch (err) {
        console.log("Dashboard Error:", err.response || err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [navigate]);

  return (
    <Layout>
      <div className="p-8 bg-gray-100 dark:bg-gray-900 min-h-screen transition">
        <h1 className="text-4xl font-bold text-green-600 mb-2">
          Welcome to NutriFit Dashboard 💪
        </h1>

        <p className="text-gray-500 mb-8">
          Track your meals, workouts and hydration daily.
        </p>

        {/* Stats */}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <SkeletonStat />
            <SkeletonStat />
            <SkeletonStat />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 transition">
              <h2 className="text-gray-500 dark:text-gray-300">Calories Today</h2>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {calories} kcal
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 transition">
              <h2 className="text-gray-500 dark:text-gray-300">Workout Duration</h2>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {minutes} mins
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 transition">
              <h2 className="text-gray-500 dark:text-gray-300">Water Intake</h2>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {water} glasses
              </p>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>

        <div className="flex flex-wrap gap-4 mb-10">
          <button
            onClick={() => navigate("/logmeal")}
            className="bg-green-600 text-white px-6 py-3 rounded-xl"
          >
            Log Meal 🍽️
          </button>

          <button
            onClick={() => navigate("/trackworkout")}
            className="bg-green-600 text-white px-6 py-3 rounded-xl"
          >
            Track Workout 🏋️
          </button>

          <button
            onClick={() => navigate("/water")}
            className="bg-green-600 text-white px-6 py-3 rounded-xl"
          >
            Track Water 💧
          </button>
        </div>

        {/* Meals */}
        <h2 className="text-2xl font-bold mb-4">Today’s Meals 🍽️</h2>

        {!loading && meals.length === 0 && (
          <p className="text-gray-500 dark:text-gray-400">No meals logged today</p>
        )}

        <div className="grid gap-4 mb-10">
          {meals.slice(0, 5).map((meal) => (
            <div
              key={meal.id}
              className="bg-white dark:bg-gray-800 shadow rounded-xl p-4 flex justify-between transition"
            >
              <div>
                <p className="font-semibold">{meal.foodName}</p>
                <p className="text-gray-500 dark:text-gray-300 text-sm">{meal.mealType}</p>
              </div>

              <div className="text-right">
                <p className="font-bold text-green-600">
                  {meal.calories * meal.quantity} kcal
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Qty: {meal.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Workouts */}
        <h2 className="text-2xl font-bold mb-4">Today’s Workouts 🏋️</h2>

        {!loading && workouts.length === 0 && (
          <p className="text-gray-500">No workouts logged today</p>
        )}

        <div className="grid gap-4">
          {workouts.slice(0, 5).map((w) => (
            <div
              key={w.id}
              className="bg-white dark:bg-gray-800 shadow rounded-xl p-4 flex justify-between transition"
            >
              <div>
                <p className="font-semibold">{w.workoutName}</p>
                <p className="text-gray-400 dark:text-gray-300 text-sm">{w.logDate}</p>
              </div>

              <div className="text-right">
                <p className="font-bold text-green-600">
                  {w.durationMinutes} mins
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

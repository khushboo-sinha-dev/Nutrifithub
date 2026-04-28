import Layout from "../layouts/Layout";
import MealsCard from "../components/MealCard";
import { useEffect, useState } from "react";
import { getMeals, deleteMeal } from "../api/mealApi";
import { useNavigate, useLocation } from "react-router-dom";
import SkeletonList from "../components/SkeletonList";

export default function Meals(){

  const [meals,setMeals] = useState([]);
  const [loading,setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const loadMeals = async () => {
      if (!userId) {
        navigate("/");
        return;
      }
      try {
        const res = await getMeals(userId);
        const mealsData = res.data?.data ?? res.data ?? [];
        console.log("Meals list API response:", res);
        setMeals(Array.isArray(mealsData) ? mealsData : []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    loadMeals();
  }, [userId, navigate, location]);

  const handleDelete = async (id) => {
    try {
      await deleteMeal(id);
      setMeals(meals.filter(meal => meal.id !== id));  
    } catch (err) {
      console.log(err);
    }
  };

  return(
    <Layout>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Meals Log 🍽️</h1>

        <button
          onClick={()=>navigate("/logmeal")}
          className="bg-green-600 text-white px-5 py-2 rounded"
        >
          + Log Meal
        </button>
      </div>

      {loading && <SkeletonList count={5}/>}

      {!loading && meals.length === 0 && (
        <p className="text-gray-500 text-lg">
          No Meals Logged Yet
        </p>
      )}

      <div className="grid gap-4">
        {meals.map((meal)=>(
          <MealsCard
            key={meal.id}
            meal={meal}
            onDelete={handleDelete}
          />
        ))}
      </div>

    </Layout>
  );
}
import { useEffect, useState } from "react";
import Layout from "../layouts/Layout";
import { addMeal } from "../api/mealApi";
import { getFoods } from "../api/foodApi";
import { useNavigate } from "react-router-dom";

export default function LogMeal(){

  const [foods,setFoods] = useState([]);
  const [foodId,setFoodId] = useState("");
  const [quantity,setQuantity] = useState("");
  const [mealType,setMealType] = useState("BREAKFAST");

  const navigate = useNavigate();

  const loadFoods = async () => {
    try {
      const res = await getFoods();
      const payload = res?.data;
      if (Array.isArray(payload)) {
        setFoods(payload);
      } else if (Array.isArray(payload?.data)) {
        setFoods(payload.data);
      } else {
        console.warn("Unexpected getFoods shape", payload);
        setFoods([]);
      }
    } catch (err) {
      console.error("loadFoods error", err);
      setFoods([]);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      navigate("/");
      return;
    }

    const loadFoodsAsync = async () => {
      await loadFoods();
    };

    loadFoodsAsync();
  }, [navigate]);

  const handleAddMeal = async ()=>{

    const token = localStorage.getItem("token");

    if(!token){
      alert("Please login first");
      navigate("/");
      return;
    }

    let userId = null;

    try{
      const payload = JSON.parse(atob(token.split(".")[1]));
      userId = payload.userId || payload.id || payload.sub;
    }catch(err){
      console.log("Token decode error", err);
    }

    if(!userId){
      alert("Session expired. Login again.");
      navigate("/");
      return;
    }

    if (!foodId) {
      alert("Select food");
      return;
    }

    if (!quantity || Number(quantity) <= 0) {
      alert("Enter valid quantity");
      return;
    }

    const data = {
      foodId: Number(foodId),
      quantity: Number(quantity),
      mealType,
      
    };

    try{
      await addMeal(data);
      alert("Meal Logged ✅");
      navigate("/meals");
    }catch(err){
      console.log(err.response?.data || err);
      alert("Error logging meal");
    }

  };

  return(
    <Layout>

      <h1 className="text-3xl font-bold mb-6">Log Meal</h1>

      <select
        value={foodId}
        onChange={(e)=>setFoodId(e.target.value)}
        className="border p-3 mr-4"
      >
        <option value="">Select Food</option>
        {foods.map(f=>(
          <option key={f.id} value={f.id}>
            {f.name}
          </option>
        ))}
      </select>

      <input
        value={quantity}
        onChange={(e)=>setQuantity(e.target.value)}
        placeholder="Quantity"
        className="border p-3 mr-4"
      />

      <select
        value={mealType}
        onChange={(e)=>setMealType(e.target.value)}
        className="border p-3 mr-4"
      >
        <option>BREAKFAST</option>
        <option>LUNCH</option>
        <option>DINNER</option>
        <option>SNACK</option>
      </select>

      <button
        onClick={handleAddMeal}
        className="bg-green-600 text-white px-6 py-2 rounded"
      >
        Add Meal
      </button>

    </Layout>
  );
}
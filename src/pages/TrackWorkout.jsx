import { useState } from "react";
import Layout from "../layouts/Layout";
import { logWorkout } from "../api/workoutApi";
import { useNavigate } from "react-router-dom";

export default function TrackWorkout(){

  const [name,setName] = useState("");
  const [minutes,setMinutes] = useState("");

  const navigate = useNavigate();
  const handleLogWorkout = async ()=>{

    if(!name || !minutes) return;

    const data = {
      workoutName: name,
      durationMinutes: Number(minutes)
    };

    try{
      await logWorkout(data);
      alert("Workout Logged ✅");
      navigate("/workouts");
    }catch(err){
      console.log(err);
      alert("Error logging workout");
    }
  };

  return(
    <Layout>

      <h1 className="text-3xl font-bold mb-6">
        Track Workout 🏋️
      </h1>

      <input
        value={name}
        onChange={(e)=>setName(e.target.value)}
        placeholder="Workout Name"
        className="border p-3 mr-4"
      />

      <input
        value={minutes}
        onChange={(e)=>setMinutes(e.target.value)}
        placeholder="Minutes"
        className="border p-3 mr-4"
      />

      <button
        onClick={handleLogWorkout}
        className="bg-green-600 text-white px-6 py-2 rounded"
      >
        Log Workout
      </button>

    </Layout>
  )
}
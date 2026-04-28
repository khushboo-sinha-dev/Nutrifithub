import Layout from "../layouts/Layout";
import { useState } from "react";
import { logWater } from "../api/waterApi";
import { useNavigate } from "react-router-dom";

export default function TrackWater(){

  const [glasses,setGlasses] = useState("");
  const navigate = useNavigate();

  const handleLog = async ()=>{

    if(!glasses) return;

    await logWater({glasses:Number(glasses)});
    alert("Water Logged 💧");
    navigate("/dashboard");
  };

  return(
    <Layout>

      <h1 className="text-3xl font-bold mb-6">Track Water 💧</h1>

      <input
        value={glasses}
        onChange={(e)=>setGlasses(e.target.value)}
        placeholder="Glasses"
        className="border p-3 mr-4"
      />

      <button
        onClick={handleLog}
        className="bg-green-600 text-white px-6 py-2 rounded"
      >
        Log
      </button>

    </Layout>
  );
}
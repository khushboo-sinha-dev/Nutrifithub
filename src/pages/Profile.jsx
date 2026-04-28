import Layout from "../layouts/Layout";
import { useEffect,useState } from "react";
import { getProfile, updateProfile } from "../api/userApi";

export default function Profile(){

  const [form,setForm] = useState({
    age:"",
    height:"",
    weight:"",
    gender:"",
    fitnessGoal:"",
    dailyCalorieGoal:"",
    dailyWaterGoal:""
  });

  const [loading,setLoading] = useState(true);

  const loadProfile = async ()=>{
    try{
      const res = await getProfile();
      setForm(res.data);
    }catch(err){
      console.log(err);
    }finally{
      setLoading(false);
    }
  };

  useEffect(()=>{
    loadProfile();
  },[]);

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  };

  const handleSave = async ()=>{
    try{
      await updateProfile(form);
      alert("Profile Updated ✅");
    }catch(err){
      console.log(err);
    }
  };

  if(loading) return <Layout>Loading...</Layout>;

  return(
    <Layout>

      <h1 className="text-3xl font-bold mb-6">Edit Profile 👤</h1>

      <div className="grid gap-4 max-w-xl">

        <input name="age" value={form.age||""} onChange={handleChange} placeholder="Age" className="border p-3"/>
        <input name="height" value={form.height||""} onChange={handleChange} placeholder="Height" className="border p-3"/>
        <input name="weight" value={form.weight||""} onChange={handleChange} placeholder="Weight" className="border p-3"/>
        <input name="gender" value={form.gender||""} onChange={handleChange} placeholder="Gender" className="border p-3"/>
        <input name="fitnessGoal" value={form.fitnessGoal||""} onChange={handleChange} placeholder="Fitness Goal" className="border p-3"/>
        <input name="dailyCalorieGoal" value={form.dailyCalorieGoal||""} onChange={handleChange} placeholder="Daily Calorie Goal" className="border p-3"/>
        <input name="dailyWaterGoal" value={form.dailyWaterGoal||""} onChange={handleChange} placeholder="Daily Water Goal" className="border p-3"/>

        <button
          onClick={handleSave}
          className="bg-green-600 text-white p-3 rounded"
        >
          Save Profile
        </button>

      </div>

    </Layout>
  );
}
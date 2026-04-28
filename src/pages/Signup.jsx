import { useState } from "react";
import { signupUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";

export default function Signup(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = async ()=>{
    try {
      await signupUser({name,email,password});
      alert("Account Created");
      navigate("/");
    } catch (err) {
      console.log(err.response?.data);
      alert("Signup failed: " + (err.response?.data?.message || "Unknown error"));
    }
  }

  return(
    <div className="h-screen flex items-center justify-center bg-green-50">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-96">

        <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
          Create Account
        </h2>

        <input
          placeholder="Name"
          className="w-full border p-3 rounded mb-4"
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-6"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          onClick={handleSignup}
          className="w-full bg-green-600 text-white p-3 rounded font-bold"
        >
          Signup
        </button>

      </div>

    </div>
  )
}
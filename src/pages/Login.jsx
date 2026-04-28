import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/authApi";

export default function Login(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async ()=>{

    setError("");
    setLoading(true);

    try{

      const res = await loginUser({email,password});

      const token = res.data.token;

      if(!token){
        setError("Token not received from server");
        setLoading(false);
        return;
      }

      // ✅ Store Token
      localStorage.setItem("token", token);

      // ✅ Decode Token → Store userId
      try{
        const payload = JSON.parse(atob(token.split(".")[1]));
        const userId = payload.userId || payload.id || payload.sub;

        if(userId){
          localStorage.setItem("userId", userId);
          console.log("UserId Stored:", userId);
        }else{
          console.log("UserId not found in token payload");
        }

      }catch(e){
        console.log("Token decode failed", e);
      }

      navigate("/dashboard");

    }catch(err){
      setError(err.response?.data?.message || "Invalid Email or Password");
    }finally{
      setLoading(false);
    }
  }

  return(
    <div className="h-screen flex items-center justify-center bg-green-50">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-96">

        <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
          NutriFit Login
        </h2>

        <input
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-2"
          onChange={(e)=>setPassword(e.target.value)}
        />

        {error && (
          <p className="text-red-500 text-sm text-center mb-3">
            {error}
          </p>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          className={`w-full text-white p-3 rounded font-bold transition 
            ${loading ? "bg-green-300" : "bg-green-600 hover:bg-green-700"}
          `}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center mt-4">
          Don't have account ?
          <Link className="text-green-600 font-bold ml-1" to="/signup">
            Signup
          </Link>
        </p>

      </div>

    </div>
  )
}
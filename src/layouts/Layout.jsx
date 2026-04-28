import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-green-50 text-black transition-all duration-300">
      {/* Navbar */}
      <div className="bg-white shadow px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1
          onClick={() => navigate("/dashboard")}
          className="text-2xl font-bold text-green-600 cursor-pointer"
        >
          NutriFit 💪
        </h1>

        <div className="flex items-center gap-6">
          {/* Existing Navigation */}
          <button
            onClick={() => navigate("/meals")}
            className="hover:text-green-600"
          >
            Meals
          </button>

          <button
            onClick={() => navigate("/workouts")}
            className="hover:text-green-600"
          >
            Workouts
          </button>

          <button
            onClick={() => navigate("/water")}
            className="hover:text-green-600"
          >
            Water
          </button>

          {/* ✅ NEW Weekly Report Button */}
          <button
            onClick={() => navigate("/report")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Weekly Report 📊
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button onClick={() => setOpen(!open)} className="text-2xl">
              👤
            </button>

            {open && (
              <div className="absolute right-0 mt-2 bg-white shadow rounded w-40 z-50">
                <button
                  onClick={() => navigate("/profile")}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Edit Profile
                </button>

                <button
                  onClick={logout}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="p-8">{children}</div>
    </div>
  );
}

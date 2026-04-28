import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import LogMeal from "./pages/LogMeal";
import TrackWorkout from "./pages/TrackWorkout";
import Meals from "./pages/Meals";
import Workout from "./pages/Workout";
import Water from "./pages/Water";
import TrackWater from "./pages/TrackWater";
import Profile from "./pages/Profile";
import WeeklyReport from "./pages/WeeklyReport";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Private */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/logmeal" element={<LogMeal />} />
          <Route path="/workouts" element={<Workout />} />
          <Route path="/trackworkout" element={<TrackWorkout />} />
          <Route path="/water" element={<Water />} />
          <Route path="/trackwater" element={<TrackWater />} />
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/report" element={<WeeklyReport />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
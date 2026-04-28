import { NavLink } from "react-router-dom"

export default function Sidebar() {

  const linkStyle = ({ isActive }) =>
    `p-3 rounded-lg transition ${
      isActive ? "bg-green-600 text-white" : "hover:bg-gray-800"
    }`

  return (
    <aside className="w-64 bg-black text-white p-5 flex flex-col">

      <h2 className="text-2xl font-bold mb-10">NutriFitHub</h2>

      <nav className="flex flex-col gap-3">

        <NavLink to="/dashboard" className={linkStyle}>Dashboard</NavLink>
        <NavLink to="/meals" className={linkStyle}>Meals</NavLink>
        <NavLink to="/workouts" className={linkStyle}>Workouts</NavLink>
        <NavLink to="/water" className={linkStyle}>Water Reminder</NavLink>
        <NavLink to="/report" className={linkStyle}>Weekly Report</NavLink>

      </nav>

    </aside>
  )
}
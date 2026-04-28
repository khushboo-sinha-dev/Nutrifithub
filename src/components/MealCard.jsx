export default function MealCard({ meal, onDelete }){

  return(
    <div className="flex justify-between bg-white shadow p-4 rounded mb-3">

      <div>
        <h2 className="font-bold">{meal.mealName}</h2>
        <p className="text-gray-600">{meal.calories} cal</p>
      </div>

      <button
        onClick={()=>onDelete(meal.id)}
        className="text-red-500 font-bold"
      >
        Delete
      </button>

    </div>
  )
}